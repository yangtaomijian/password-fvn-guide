'use strict';
// Offline contract checks. The real Password transport only sees the in-memory fetch below.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const js = file => fs.readFileSync(path.join(__dirname,'../assets/pw-'+file+'.html'),'utf8').split('<script>')[1].split('</script>')[0];
const id = n => '00000000-0000-4000-8000-' + String(n).padStart(12,'0');
const receipt = 'a'.repeat(64), participant = 'b'.repeat(64);
const page = {pageKey:'guide.path-system',locale:'en',guideVersion:'b0.85'};
async function check(enabled) {
  let request, result = {}, status = 200;
  const meta = {environment:'production',api:'https://discussion.carambi.com','turnstile-sitekey':'0xTest',community:enabled?'on':'off'};
  const window = {};
  const document = {documentElement:{lang:'en'},querySelector(selector) {
    return {content:meta[selector.match(/pw-discussion-([^"]+)/)[1]]};
  }};
  const context = {document, window, location:{hostname:'password.carambi.com'}, URL, AbortController, setTimeout, clearTimeout,
    fetch:async (url, options) => {
      const u = new URL(url);
      assert.equal(u.origin,meta.api);
      assert.equal(options.credentials,'omit');
      assert.equal(options.referrerPolicy,'no-referrer');
      request = {path:u.pathname, params:Object.fromEntries(u.searchParams),body:options.body && JSON.parse(options.body)};
      return {ok:true,status,json:async () => result};
    }};
  vm.runInNewContext(js('discussion-remote'),context);
  const api = window.__pwDiscussionRemoteTransport;
  assert.equal(api.community,enabled);
  assert.equal(api.reactionVersion,enabled?3:2);
  const detail = {section:'persistent',target:id(1),afterReply:id(2)};
  await api.readDiscussion({...page,...detail});
  assert.deepEqual(request.params, enabled ? {...page,...detail,paged:'1',spoilerAware:'1'} : {...page,section:'persistent'});
  if (enabled) {
    await assert.rejects(api.readDiscussion({...page,...detail,cursor:'old'}));
    await assert.rejects(api.readDiscussion({...page,afterReply:id(3)}));
  }
  await api.readSummary({locale:'en',category:'help',unresolved:'1',receipt});
  assert.deepEqual(request.params,enabled ? {locale:'en',category:'help',unresolved:'1'} : {locale:'en'});
  status = 201;
  result = {ok:true,receipt,until:Date.now()+900000,commentId:id(5)};
  const community = {participant,category:'help',spoiler:'ending'};
  const post = await api.postComment({...page,community});
  assert.deepEqual(request.body.community,enabled ? community : undefined);
  assert.equal(post.receipt,enabled ? receipt : undefined);
  assert.equal(post.until,enabled ? result.until : undefined);
  await api.postComment({...page,parentCommentId:id(1),replyToCommentId:id(4),community});
  assert.deepEqual(request.body.community,enabled ? {participant,spoiler:'ending'} : undefined);
  assert.equal(request.body.replyToCommentId,id(4));
  status = 200; result = {ok:true};
  const resolve = {commentId:id(5),action:'resolve',resolved:false,receipt};
  if (!enabled) return assert.rejects(api.control(resolve));
  await api.control(resolve);
  assert.equal(request.path,'/v1/discussion/control');
  assert.deepEqual(request.body,resolve);
  await api.control({...resolve,action:'withdraw'});
  assert.deepEqual(request.body,{commentId:id(5),action:'withdraw',receipt});
  await assert.rejects(api.control({...resolve,receipt:'bad'}));
  status = 409;
  await assert.rejects(api.control(resolve));
  status = 200;
  const counts = {like:0,heart:0,smile:0,celebrate:0,thinking:0,sad:0,surprised:1,thanks:1};
  result = {ok:true,reaction:{commentId:id(5),selected:['thanks'],counts,canReact:true}};
  await api.setReaction({...page,visitorId:'c'.repeat(64),reactionVersion:3,commentId:id(5),intent:'add',type:'thanks'});
  assert.equal(request.body.reactionVersion,3);
  assert(!JSON.stringify(request).includes(receipt));

  window.__pwDiscussionRuntime = {transport:api};
  vm.runInNewContext(js('community'),context);
  const tree = {id:id(1),spoiler:'story',replies:[
    {id:id(8),replyToCommentId:id(7),replyTo:{id:id(7),spoiler:'ending'}},
    {id:id(9),replyToCommentId:id(8)}, {id:id(10),replyToCommentId:id(1)}]};
  window.__pwCommunity.protect(tree);
  assert.deepEqual(tree.replies.map(r => r.spoiler),['ending','ending','story']);
}
(async () => {
  await check(false); await check(true);
  console.log('Password offline community contract, legacy switch and spoiler inheritance PASS');
})().catch(error => {console.error(error);process.exitCode=1;});
