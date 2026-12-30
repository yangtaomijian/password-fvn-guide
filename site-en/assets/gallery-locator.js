(() => {
  "use strict";

  const initialize = () => {
    const root = document.querySelector("#gallery-locator-root");

    if (
      !root ||
      root.dataset.galleryLocatorInitialized === "true"
    ) {
      return;
    }

    root.dataset.galleryLocatorInitialized = "true";

  const setupIndexToggle = () => {
    const index = document.querySelector("#gallery-trigger-index");
    const oldHeader = index?.querySelector(":scope > .callout-header");
    const body = index?.querySelector(":scope > .callout-collapse");
    if (!oldHeader || !body) return;

    // Keep Quarto's collapse target and use a native keyboard-accessible button.
    const header = document.createElement("button");
    for (const { name, value } of oldHeader.attributes) {
      header.setAttribute(name, value);
    }
    header.type = "button";
    header.append(...oldHeader.childNodes);
    oldHeader.replaceWith(header);
    const title = header.querySelector(".callout-title-container");
    const titleCopy = title.cloneNode(true);
    titleCopy.querySelectorAll(".screen-reader-only").forEach((node) => node.remove());
    const closedTitle = titleCopy.textContent.trim();
    const action = document.createElement("span");
    action.className = "gallery-index-action";
    action.setAttribute("aria-hidden", "true");
    header.append(action);

    const navigation = document.querySelector("#quarto-header");
    const updateOffset = () => {
      const bottom = Math.max(0, navigation?.getBoundingClientRect().bottom || 0);
      index.style.setProperty("--gallery-index-top", `${bottom}px`);
      return bottom;
    };
    const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const afterHeaderSettles = async () => {
      await nextFrame();
      for (let transition = 0; transition < 2; transition += 1) {
        const animations = navigation?.getAnimations()
          .filter((animation) => animation.playState === "running")
          .map((animation) => animation.finished) || [];
        if (!animations.length) return;
        await Promise.allSettled(animations);
        await nextFrame();
      }
    };
    let pendingFrame = 0;
    const scheduleOffset = () => {
      if (pendingFrame) return;
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = 0;
        updateOffset();
        if (navigation?.getAnimations().some((animation) => animation.playState === "running")) {
          scheduleOffset();
        }
      });
    };
    window.addEventListener("scroll", scheduleOffset, { passive: true });
    window.addEventListener("resize", scheduleOffset);
    if (navigation) {
      new ResizeObserver(scheduleOffset).observe(navigation);
      navigation.addEventListener("transitionrun", scheduleOffset);
      navigation.addEventListener("transitionend", scheduleOffset);
    }

    const setExpanded = (expanded) => {
      index.classList.toggle("gallery-index-open", expanded);
      title.textContent = expanded ? "Full index" : closedTitle;
      action.textContent = expanded ? "Collapse" : "Expand";
      header.setAttribute("aria-label", expanded ? "Collapse full index" : "Expand full index");
      updateOffset();
    };
    let returnToHeader = false;
    let returnToken = 0;
    let collapseSpacer = null;
    const removeSpacer = (spacer = collapseSpacer) => {
      if (!spacer) return;
      spacer.remove();
      if (collapseSpacer === spacer) collapseSpacer = null;
    };
    body.addEventListener("show.bs.collapse", () => {
      returnToken += 1;
      returnToHeader = false;
      removeSpacer();
      setExpanded(true);
    });
    body.addEventListener("hide.bs.collapse", () => {
      returnToken += 1;
      removeSpacer();
      const visibleBottom = updateOffset();
      const indexBounds = index.getBoundingClientRect();
      const headerBounds = header.getBoundingClientRect();
      returnToHeader = indexBounds.top < visibleBottom &&
        indexBounds.bottom > visibleBottom &&
        headerBounds.bottom > visibleBottom &&
        headerBounds.top < window.innerHeight;
      if (!returnToHeader) return;

      const spacer = document.createElement("div");
      spacer.className = "gallery-index-collapse-spacer";
      spacer.setAttribute("aria-hidden", "true");
      spacer.setAttribute("inert", "");
      spacer.style.cssText = `display:block;height:${body.getBoundingClientRect().height}px;margin:0;padding:0;border:0;pointer-events:none`;
      index.after(spacer);
      collapseSpacer = spacer;
      const indexY = indexBounds.top + window.scrollY;
      const token = returnToken;
      queueMicrotask(() => {
        if (token === returnToken && collapseSpacer === spacer &&
            body.classList.contains("collapsing")) {
          window.scrollTo({ top: indexY - updateOffset() - 8, behavior: "instant" });
        }
      });
      requestAnimationFrame(() => {
        if (token === returnToken && body.classList.contains("show") &&
            !body.classList.contains("collapsing")) {
          returnToHeader = false;
          removeSpacer(spacer);
        }
      });
    });
    body.addEventListener("hidden.bs.collapse", () => {
      setExpanded(false);
      const shouldReturn = returnToHeader;
      returnToHeader = false;
      const spacer = collapseSpacer;
      if (!shouldReturn) {
        removeSpacer(spacer);
        return;
      }

      const token = returnToken;
      const isCurrent = () => token === returnToken &&
        !body.classList.contains("show") &&
        !body.classList.contains("collapsing");
      const placeHeader = () => {
        const documentY = header.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: documentY - updateOffset() - 8, behavior: "instant" });
      };
      (async () => {
        await nextFrame();
        await nextFrame();
        if (!isCurrent()) return;
        placeHeader();
        await afterHeaderSettles();
        if (!isCurrent()) return;
        placeHeader();
        header.focus({ preventScroll: true });
        if (Math.abs(header.getBoundingClientRect().top - updateOffset() - 8) > 8) {
          placeHeader();
        }
        if (!isCurrent()) return;
        removeSpacer(spacer);
        await nextFrame();
        if (!isCurrent()) return;
        if (Math.abs(header.getBoundingClientRect().top - updateOffset() - 8) > 1) {
          placeHeader();
        }
      })();
    });
    window.addEventListener("pagehide", () => {
      returnToken += 1;
      removeSpacer();
    });
    // Links to character headings must not reveal the folded index without consent.
    let pendingGroup = null;
    const followGroup = async () => {
      let target;
      try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); }
      catch { target = null; }
      if (!target?.matches(".gallery-trigger-group") || !body.contains(target)) {
        if (pendingGroup && !body.classList.contains("show")) setExpanded(false);
        pendingGroup = null;
        return;
      }
      pendingGroup = target;
      if (body.classList.contains("collapsing")) return;

      const expanded = body.classList.contains("show");
      if (!expanded) {
        title.textContent = "Linked section (spoilers)";
        action.textContent = "Show section";
        header.setAttribute("aria-label", "Show linked section (spoilers)");
      }
      await nextFrame();
      await nextFrame();
      if (pendingGroup !== target || body.classList.contains("collapsing")) return;
      const anchor = expanded ? target : header;
      const align = () => {
        // Scrolling back up can bring the mobile navigation bar into view.
        const top = Math.max(updateOffset(), navigation?.offsetHeight || 0);
        const offset = top + (expanded ? header.getBoundingClientRect().height : 0);
        window.scrollTo({top: window.scrollY + anchor.getBoundingClientRect().top - offset - 12, behavior: "instant"});
      };
      align();
      await afterHeaderSettles();
      if (pendingGroup !== target || body.classList.contains("collapsing")) return;
      align();
      if (expanded) pendingGroup = null;
      else header.focus({preventScroll: true});
    };
    body.addEventListener("shown.bs.collapse", () => { if (pendingGroup) followGroup(); });
    window.addEventListener("hashchange", followGroup);
    window.addEventListener("pageshow", event => { if (!event.persisted) followGroup(); });
    document.addEventListener("click", event => {
      const link = event.target.closest("a.pw-discussion-fragment");
      if (link && link.hash && link.href === location.href && !event.defaultPrevented &&
          !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) followGroup();
    });
    setExpanded(body.classList.contains("show"));
  };
  setupIndexToggle();

  const layout = document.querySelector('#pw-gallery-gaps');
  function loadGallery() {
  const total = layout?.dataset.total === '101' ? 101 : 100;

  const EXPECTED_COUNTS = {
    Memories: total - 28,
    Trauma: 28
  };
  const DEBOUNCE_DELAY = 150;
  const records = [];
  const nonGalleryRecords = [];
  const searchRecords = [];
  const recordsByPosition = new Map();

  const normalizeText = (value) =>
    value.replace(/\s+/g, " ").trim();

  const normalizeGalleryFlag = (value) => {
    const normalized = normalizeText(value).toLowerCase();
    if (normalized === "yes") return true;
    if (normalized === "no") return false;
    return null;
  };

  const positionKey = (tab, row, column) =>
    `${tab.toLowerCase()}:${row}:${column}`;

  const pathSearchTerms = (date) => {
    const markedPaths = date.match(/^D\d+\s+([A-GP](?:\/[A-GP])?)(?:\s+Redux)?$/i);
    const datedBranch = date.match(/^D\d+([A-GP])$/i);
    const paths = markedPaths?.[1].split("/") ||
      (datedBranch ? [datedBranch[1]] : []);
    return paths.map((path) => `Path ${path}`).join(" ");
  };

  const readGallery = (selector) => {
    const grid = document.querySelector(selector);

    if (!grid) {
      throw new Error(`Gallery table container not found: ${selector}`);
    }

    const tab = grid.dataset.galleryTab;

    if (!Object.hasOwn(EXPECTED_COUNTS, tab)) {
      throw new Error(`Invalid Gallery tab: ${tab || "not set"}`);
    }

    const table = grid.querySelector("table");

    if (!table) {
      throw new Error(`${tab} Gallery table not found`);
    }

    table.querySelectorAll("tbody tr").forEach((rowElement) => {
      const cells = Array.from(rowElement.cells);
      const row = Number.parseInt(
        normalizeText(cells[0]?.textContent || ""),
        10
      );

      if (!Number.isInteger(row)) {
        throw new Error(`${tab} Gallery contains an unreadable row number`);
      }

      if (cells.length !== (total === 101 && tab === 'Memories' && row === 19 ? 2 : 5)) {
        throw new Error(`${tab} row does not contain four scene cells ${row}`);
      }

      cells.slice(1).forEach((cellElement, index) => {
        const column = index + 1;
        const labelElement = cellElement.querySelector(".gallery-scene-label");
        const metadataElement = cellElement.querySelector("small");

        if (!labelElement || !metadataElement) {
          throw new Error(`${tab} incomplete position data ${row}:${column}`);
        }

        const sceneLabel = normalizeText(labelElement.textContent || "");
        const metadata = normalizeText(metadataElement.textContent || "");
        const date = normalizeText(metadata.split("·")[0] || "");
        const key = positionKey(tab, row, column);
        const id = `gallery-${tab.toLowerCase()}-r${row}-c${column}`;

        if (!sceneLabel || !date) {
          throw new Error(`${tab} incomplete position data ${row}:${column}`);
        }

        if (recordsByPosition.has(key)) {
          throw new Error(`${tab} duplicate coordinate ${row}:${column}`);
        }

        const record = {
          key,
          tab,
          row,
          column,
          sceneLabel,
          metadata,
          date,
          cellElement
        };

        cellElement.dataset.galleryTab = tab;
        cellElement.dataset.galleryRow = String(row);
        cellElement.dataset.galleryColumn = String(column);
        cellElement.id = id;

        records.push(record);
        recordsByPosition.set(key, record);
      });
    });
  };

  const showReadError = (error, message = "Unable to read Gallery data") => {
    console.error("Gallery locator data error:", error);
    root.innerHTML = "";

    const panel = document.createElement("section");
    panel.className = "gallery-locator gallery-locator-error";

    const heading = document.createElement("h2");
    heading.textContent = "CG Gallery Locator";

    const status = document.createElement("div");
    status.className = "gallery-locator-status";
    status.setAttribute("aria-live", "polite");
    status.textContent = message;

    panel.append(heading, status);
    root.append(panel);
  };

  try {
    readGallery("#gallery-memories");
    readGallery("#gallery-trauma");
  } catch (error) {
    showReadError(error);
    return;
  }

  const counts = records.reduce((result, record) => {
    result[record.tab] += 1;
    return result;
  }, { Memories: 0, Trauma: 0 });

  if (
    counts.Memories !== EXPECTED_COUNTS.Memories ||
    counts.Trauma !== EXPECTED_COUNTS.Trauma ||
    records.length !== total
  ) {
    showReadError(
      new Error(
        `Expected Memories ${total - 28}, Trauma 28, total ${total}; found ` +
        `Memories ${counts.Memories}, Trauma ${counts.Trauma}, ` +
        `total ${records.length}`
      )
    );
    return;
  }

  const readTriggerDetails = () => {
    const triggerIndex = document.querySelector("#gallery-trigger-index");

    if (!triggerIndex) {
      throw new Error("Complete trigger index not found: #gallery-trigger-index");
    }

    const details = [];
    const groups = triggerIndex.querySelectorAll(".gallery-trigger-group");

    groups.forEach((group) => {
      const category = normalizeText(group.dataset.category || "");
      const table = group.querySelector("table");

      if (!category || !table) {
        throw new Error("A trigger-index group is missing its category or table");
      }

      table.querySelectorAll("tbody tr").forEach((detailRowElement) => {
        const cells = Array.from(detailRowElement.cells);

        if (cells.length !== 4) {
          throw new Error(`${category} trigger-index row does not have four cells`);
        }

        const galleryFlag = normalizeGalleryFlag(cells[1].textContent || "");

        if (galleryFlag === false) {
          return;
        }

        if (galleryFlag !== true) {
          throw new Error(`${category} trigger-index row has an invalid Gallery flag`);
        }

        const link = cells[0].querySelector('a[href^="#gallery-"]');
        const sceneLabel = normalizeText(link?.textContent || "");
        const match = link?.getAttribute("href")?.match(
          /^#gallery-(memories|trauma)-r(\d+)-c(\d+)$/
        );

        if (!sceneLabel || !match) {
          throw new Error(`${category} trigger-index row is missing its scene position`);
        }

        const tab = match[1] === "memories" ? "Memories" : "Trauma";
        const row = Number.parseInt(match[2], 10);
        const column = Number.parseInt(match[3], 10);
        const key = positionKey(tab, row, column);
        const displayedPosition = normalizeText(
          cells[0].querySelector("small")?.textContent || ""
        );
        const expectedPosition = `${tab} · row ${row}, column ${column}`;

        if (displayedPosition !== expectedPosition) {
          throw new Error(`${category} displayed trigger position does not match its link ${key}`);
        }

        const trigger = cells[2].cloneNode(true);
        trigger.querySelectorAll("br").forEach(br => br.replaceWith(" · "));
        const triggerText = normalizeText(trigger.textContent);
        const context = normalizeText(
          cells[3].innerText || cells[3].textContent || ""
        );

        details.push({
          key,
          sceneLabel,
          category,
          galleryFlag,
          triggerText,
          context,
          detailRowElement
        });
      });
    });

    return details;
  };

  const readNonGalleryDetails = () => {
    const index = document.querySelector("#gallery-non-gallery-index");
    const table = index?.querySelector("table");

    if (!index || !table) {
      throw new Error("Non-Gallery index not found: #gallery-non-gallery-index");
    }

    return Array.from(table.querySelectorAll("tbody tr")).map(
      (detailRowElement, index) => {
        const cells = Array.from(detailRowElement.cells);

        if (cells.length !== 4) {
          throw new Error("A non-Gallery index row does not have four cells");
        }

        const sceneLabel = normalizeText(
          cells[0].querySelector(".gallery-scene-label")?.textContent || ""
        );
        const galleryFlag = normalizeGalleryFlag(cells[1].textContent || "");
        const trigger = cells[2].cloneNode(true);
        trigger.querySelectorAll("br").forEach(br => br.replaceWith(" · "));
        const triggerText = normalizeText(trigger.textContent);
        const context = normalizeText(
          cells[3].innerText || cells[3].textContent || ""
        );

        if (!sceneLabel || galleryFlag !== false) {
          throw new Error("A non-Gallery index row has an invalid scene or Gallery flag");
        }

        return {
          guideId: `non-gallery:${index + 1}`,
          sceneLabel,
          category: "Non-Gallery",
          galleryFlag,
          triggerText,
          context,
          detailRowElement
        };
      }
    );
  };

  const ensureTriggerTableScrollers = () => {
    document.querySelectorAll(
      "#gallery-trigger-index .gallery-trigger-group table"
    ).forEach((table) => {
      if (table.parentElement?.classList.contains(
        "gallery-trigger-table-scroll"
      )) {
        return;
      }

      const scroller = document.createElement("div");
      scroller.className = "gallery-trigger-table-scroll";
      table.before(scroller);
      scroller.append(table);
    });
  };

  const ensureNonGalleryTableScroller = () => {
    const table = document.querySelector(
      "#gallery-non-gallery-index table"
    );

    if (
      !table ||
      table.parentElement?.classList.contains(
        "gallery-non-gallery-table-scroll"
      )
    ) {
      return;
    }

    const scroller = document.createElement("div");
    scroller.className = "gallery-non-gallery-table-scroll";
    table.before(scroller);
    scroller.append(table);
  };

  try {
    const details = readTriggerDetails();
    const nonGalleryDetails = readNonGalleryDetails();
    const detailsByPosition = new Map();
    const nonGalleryByGuideId = new Map();

    details.forEach((detail) => {
      if (detailsByPosition.has(detail.key)) {
        throw new Error(`Duplicate position in trigger index: ${detail.key}`);
      }
      detailsByPosition.set(detail.key, detail);
    });

    nonGalleryDetails.forEach((detail) => {
      if (nonGalleryByGuideId.has(detail.guideId)) {
        throw new Error(`Duplicate local non-Gallery record: ${detail.guideId}`);
      }
      nonGalleryByGuideId.set(detail.guideId, detail);
    });

    const missingPositions = records
      .filter((record) => !detailsByPosition.has(record.key))
      .map((record) => record.key);
    const extraPositions = details
      .filter((detail) => !recordsByPosition.has(detail.key))
      .map((detail) => detail.key);

    if (
      details.length !== total ||
      detailsByPosition.size !== total ||
      missingPositions.length > 0 ||
      extraPositions.length > 0
    ) {
      throw new Error(
        `Trigger details do not match coordinate entries: ${details.length} / ${detailsByPosition.size}; ` +
        `missing [${missingPositions.join(", ") || "none"}]; ` +
        `extra [${extraPositions.join(", ") || "none"}]`
      );
    }

    if (
      nonGalleryDetails.length !== 3 ||
      nonGalleryByGuideId.size !== 3
    ) {
      throw new Error(`Expected 3 non-Gallery records; found: ${nonGalleryDetails.length}`);
    }

    records.forEach((record) => {
      const detail = detailsByPosition.get(record.key);
      if (record.sceneLabel !== detail.sceneLabel) {
        throw new Error(`Scene labels differ between coordinate and trigger tables: ${record.key}`);
      }
      Object.assign(record, detail);
      record.inGallery = true;
      record.searchText = [
        record.sceneLabel,
        record.cellElement.dataset.scene === "deanlove" ? "deanlove" : "",
        record.metadata,
        record.date,
        pathSearchTerms(record.date),
        record.triggerText,
        record.context,
        record.category,
        record.tab,
        `${record.tab} ${record.row} ${record.column}`,
        `${record.tab} row ${record.row} column ${record.column}`,
        `row ${record.row} column ${record.column}`,
        `${record.tab} r${record.row} c${record.column}`,
        `r${record.row} c${record.column}`
      ].join(" ").toLowerCase();
    });

    nonGalleryDetails.forEach((detail) => {
      const record = {
        ...detail,
        inGallery: false,
        tab: null,
        row: null,
        column: null,
        cellElement: null,
        metadata: "",
        date: ""
      };

      record.searchText = [
        record.sceneLabel,
        record.triggerText,
        record.context,
        record.category,
        "Non-Gallery"
      ].join(" ").toLowerCase();
      nonGalleryRecords.push(record);
    });

    searchRecords.push(...records, ...nonGalleryRecords);

    ensureTriggerTableScrollers();
    ensureNonGalleryTableScroller();
  } catch (error) {
    showReadError(error, "Unable to link Gallery data");
    return;
  }

  root.innerHTML = `
    <section class="gallery-locator" aria-labelledby="gallery-locator-title">
      <header class="gallery-locator-header">
        <h2 id="gallery-locator-title">CG Gallery Locator</h2>
        <p>Locate a Gallery scene by tab and grid position, or search by scene, date, Path, story clue, or character category.</p>
        <p class="gallery-locator-count">${total} Gallery CGs loaded</p>
      </header>

      <fieldset class="gallery-locator-section gallery-locator-exact">
        <legend>Locate by position</legend>
        <div class="gallery-locator-controls">
          <label for="gallery-locator-tab">Tab</label>
          <select id="gallery-locator-tab">
            <option value="Memories">Memories</option>
            <option value="Trauma">Trauma</option>
          </select>

          <label for="gallery-locator-row">Row</label>
          <select id="gallery-locator-row"></select>

          <label for="gallery-locator-column">Column</label>
          <select id="gallery-locator-column">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>

          <div class="gallery-location-actions">
            <button type="button" id="gallery-locator-go">View details</button>
            <button type="button" id="gallery-location-clear" aria-label="Clear position" hidden>Clear</button>
          </div>
        </div>
        <div class="gallery-location-output">
          <div class="gallery-location-status" aria-live="polite"></div>
          <div class="gallery-location-detail" aria-live="polite"></div>
        </div>
      </fieldset>

      <fieldset class="gallery-locator-section gallery-locator-search">
        <legend>Search the Gallery</legend>
        <label for="gallery-locator-query">Search by scene, date, Path, story clue, character category, or grid position</label>
        <div class="gallery-locator-search-row">
          <input
            id="gallery-locator-query"
            type="search"
            placeholder="For example: Hoss, D8, or Memories row 6 column 4"
            autocomplete="off"
          >
          <button type="button" id="gallery-locator-clear" aria-label="Clear search">Clear</button>
        </div>
        <div class="gallery-search-status" aria-live="polite"></div>
        <div class="gallery-search-results"></div>
        <div class="gallery-search-detail" aria-live="polite"></div>
      </fieldset>
    </section>
  `;

  const tabSelect = root.querySelector("#gallery-locator-tab");
  const rowSelect = root.querySelector("#gallery-locator-row");
  const columnSelect = root.querySelector("#gallery-locator-column");
  const locateButton = root.querySelector("#gallery-locator-go");
  const searchInput = root.querySelector("#gallery-locator-query");
  const clearLocationButton = root.querySelector("#gallery-location-clear");
  const clearButton = root.querySelector("#gallery-locator-clear");
  const resultsElement = root.querySelector(
    ".gallery-search-results"
  );
  const locationStatusElement = root.querySelector(
    ".gallery-location-status"
  );
  const locationDetailElement = root.querySelector(
    ".gallery-location-detail"
  );
  const searchStatusElement = root.querySelector(
    ".gallery-search-status"
  );
  const searchDetailElement = root.querySelector(
    ".gallery-search-detail"
  );
  let debounceTimer;
  let locationRecord = null;
  let searchRecord = null;
  let activeQuery = "";

  const rowsForTab = (tab) =>
    Array.from(
      new Set(
        records
          .filter((record) => record.tab === tab)
          .map((record) => record.row)
      )
    ).sort((left, right) => left - right);

  const populateRows = (tab, preferredRow = 1) => {
    const rows = rowsForTab(tab);
    rowSelect.replaceChildren();

    rows.forEach((row) => {
      const option = document.createElement("option");
      option.value = String(row);
      option.textContent = String(row);
      rowSelect.append(option);
    });

    rowSelect.value = rows.includes(preferredRow)
      ? String(preferredRow)
      : String(rows[0]);
  };

  const clearLocationOutput = () => {
    locationRecord = null;
    clearLocationButton.hidden = true;
    locationStatusElement.replaceChildren();
    locationDetailElement.replaceChildren();
  };

  const clearSearchOutput = () => {
    searchStatusElement.replaceChildren();
    resultsElement.replaceChildren();
    searchDetailElement.replaceChildren();
  };

  const createDetailField = (label, value, className = "") => {
    const field = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");

    if (className) {
      field.className = className;
    }

    term.textContent = label;
    description.textContent = value;
    field.append(term, description);
    return field;
  };

  const renderDetail = (record, targetElement) => {
    const card = document.createElement("section");
    card.className = "gallery-detail-card";

    const heading = document.createElement("h3");
    heading.textContent = record.sceneLabel;

    const fields = document.createElement("dl");
    fields.className = "gallery-detail-grid";
    const detailFields = [
      createDetailField(
        record.inGallery ? "Gallery position" : "Gallery status",
        record.inGallery
          ? `${record.tab} · row ${record.row}, column ${record.column}`
          : "Not in Gallery"
      ),
      createDetailField("Category", record.category),
      createDetailField("Earliest appearance", record.triggerText)
    ];

    detailFields.push(
      createDetailField(
        "Story clue",
        record.context,
        "gallery-detail-context"
      )
    );
    fields.append(...detailFields);

    card.append(heading, fields);
    targetElement.replaceChildren(card);
  };

  const clearMatchHighlights = () => {
    records.forEach(({ cellElement }) => {
      cellElement.classList.remove("gallery-cell-match");
    });
  };

  // A cell can be selected by either lookup, or by both at once.
  const updateTargets = () => {
    records.forEach((record) => {
      record.cellElement.classList.toggle(
        "gallery-cell-target",
        record === locationRecord || record === searchRecord
      );
    });
  };

  const resultKey = (record) => record.key || record.guideId;

  const replaceUrl = () => {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    params.set('slots', String(total));
    if (locationRecord) {
      params.set("tab", locationRecord.tab.toLowerCase());
      params.set("row", locationRecord.row);
      params.set("col", locationRecord.column);
    } else {
      ["tab", "row", "col"].forEach((key) => params.delete(key));
    }

    // Quarto consumes "q" for site search before the locator runs.
    params.delete("q");
    if (activeQuery) params.set("cg", activeQuery);
    else params.delete("cg");
    if (searchRecord) params.set("pick", resultKey(searchRecord));
    else params.delete("pick");

    window.history.replaceState(window.history.state, "", url);
  };

  const positionLabel = (record) =>
    `${record.tab} · row ${record.row}, column ${record.column} · ` +
    record.sceneLabel;

  const locateRecord = (record) => {
    locationRecord = record;
    clearLocationButton.hidden = false;
    locationStatusElement.textContent = positionLabel(record);
    renderDetail(record, locationDetailElement);
    updateTargets();
  };

  const locateSelected = () => {
    const record = recordsByPosition.get(
      positionKey(tabSelect.value, rowSelect.value, columnSelect.value)
    );
    if (record) {
      locateRecord(record);
    } else {
      clearLocationOutput();
      locationStatusElement.textContent = "No Gallery scene was found at that position.";
      updateTargets();
    }
    replaceUrl();
  };

  const selectSearchRecord = (record, { updateUrl = true } = {}) => {
    searchRecord = record;
    searchStatusElement.textContent = record.inGallery
      ? positionLabel(record)
      : `Not in Gallery · ${record.sceneLabel}`;
    renderDetail(record, searchDetailElement);
    updateTargets();
    if (updateUrl) replaceUrl();
  };

  const matchReasonFor = (record, rawQuery, positionRecord) => {
    const query = rawQuery.trim().toLowerCase();
    const includesQuery = (value) =>
      normalizeText(value || "").toLowerCase().includes(query);

    if (positionRecord === record) {
      return `Matched field: Gallery position · ${record.tab} row ${record.row}, column ${record.column}`;
    }

    if (includesQuery(record.sceneLabel)) {
      return "Matched field: scene";
    }

    if (
      includesQuery(record.triggerText) ||
      includesQuery(record.metadata) ||
      includesQuery(record.date) ||
      includesQuery(pathSearchTerms(record.date))
    ) {
      return `Matched field: appearance date / Path · ${record.triggerText}`;
    }

    if (includesQuery(record.category)) {
      return `Matched field: category · ${record.category}`;
    }

    if (includesQuery(record.context)) {
      return "Matched field: story clue";
    }

    if (!record.inGallery) {
      return "Matched field: Gallery status · Not in Gallery";
    }

    return `Matched field: Gallery position · ${record.tab} row ${record.row}, column ${record.column}`;
  };

  const renderSearchResults = (matches, rawQuery, positionRecord) => {
    resultsElement.replaceChildren();

    matches.forEach((record) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-locator-result";

      const name = document.createElement("strong");
      name.textContent = record.sceneLabel;

      const position = document.createElement("span");
      position.className = "gallery-result-position";
      position.textContent = record.inGallery
        ? `${record.tab} · row ${record.row}, column ${record.column}`
        : "Not in Gallery";

      const matchReason = document.createElement("span");
      matchReason.className = "gallery-result-match";
      matchReason.textContent = matchReasonFor(
        record,
        rawQuery,
        positionRecord
      );

      const category = document.createElement("span");
      category.className = "gallery-result-category";
      category.textContent = `Category: ${record.category}`;

      const trigger = document.createElement("span");
      trigger.className = "gallery-result-trigger";
      trigger.textContent = `Earliest appearance: ${record.triggerText}`;

      const context = document.createElement("span");
      context.className = "gallery-result-context";
      context.textContent = record.context;

      button.append(
        name,
        position,
        matchReason,
        category,
        trigger,
        context
      );
      button.addEventListener("click", () => {
        selectSearchRecord(record);
      });
      resultsElement.append(button);
    });
  };

  const parsePositionQuery = (value) => {
    const match = value.trim().match(
      /^(?:(memories|trauma)\s*(?:·\s*)?)?(?:row\s*(\d+)\s*(?:,\s*)?(?:column|col)\s*(\d+)|(\d+)\s*(?:[-/]\s*|\s+)(\d+))$/i
    );

    if (!match) {
      return null;
    }

    const explicitTab = match[1]?.toLowerCase();
    const tab = explicitTab === "memories"
      ? "Memories"
      : explicitTab === "trauma"
        ? "Trauma"
        : tabSelect.value;
    const row = Number.parseInt(match[2] || match[4], 10);
    const column = Number.parseInt(match[3] || match[5], 10);

    if (
      !rowsForTab(tab).includes(row) ||
      ![1, 2, 3, 4].includes(column)
    ) {
      return null;
    }

    return recordsByPosition.get(positionKey(tab, row, column)) || null;
  };

  const applySearch = ({ updateUrl = true } = {}) => {
    const rawQuery = searchInput.value.trim();
    const query = rawQuery.toLowerCase();
    activeQuery = rawQuery;
    searchRecord = null;
    clearMatchHighlights();
    updateTargets();

    if (!query) {
      clearSearchOutput();
      if (updateUrl) replaceUrl();
      return [];
    }

    const positionRecord = parsePositionQuery(rawQuery);
    const currentResults = positionRecord
      ? [positionRecord]
      : searchRecords.filter((record) =>
          record.searchText.includes(query)
        );

    currentResults.forEach(({ cellElement }) => {
      cellElement?.classList.add("gallery-cell-match");
    });
    renderSearchResults(currentResults, rawQuery, positionRecord);

    if (currentResults.length === 0) {
      searchStatusElement.textContent =
        `No Gallery CGs match “${rawQuery}”.`;
      searchDetailElement.replaceChildren();
    } else {
      const resultType = currentResults.every(
        (record) => record.inGallery
      )
        ? "Gallery CG"
        : "image record";
      searchStatusElement.textContent =
        `${currentResults.length} matching ${resultType}` +
        `${currentResults.length === 1 ? "" : "s"} found.`;

      if (currentResults.length === 1) {
        renderDetail(currentResults[0], searchDetailElement);
      } else {
        searchDetailElement.replaceChildren();
      }
    }

    if (updateUrl) replaceUrl();
    return currentResults;
  };

  const clearSearchOnly = () => {
    window.clearTimeout(debounceTimer);
    searchInput.value = "";
    applySearch();
  };

  clearLocationButton.addEventListener("click", () => {
    clearLocationOutput();
    updateTargets();
    replaceUrl();
    locateButton.focus({ preventScroll: true });
  });
  tabSelect.addEventListener("change", () => {
    populateRows(tabSelect.value, 1);
  });
  locateButton.addEventListener("click", locateSelected);
  clearButton.addEventListener("click", clearSearchOnly);

  searchInput.addEventListener("input", () => {
    window.clearTimeout(debounceTimer);

    debounceTimer = window.setTimeout(() => {
      applySearch();
    }, DEBOUNCE_DELAY);
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      clearSearchOnly();
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      window.clearTimeout(debounceTimer);
      const matches = applySearch();

      if (matches.length > 0) {
        selectSearchRecord(matches[0]);
      }
    }
  });

  const updateColumns = () => {
    const last = tabSelect.value === 'Memories' && rowSelect.value === '19';
    for (const opt of columnSelect.options) opt.disabled = last && opt.value !== '1';
    if (last) columnSelect.value = '1';
  };
  rowSelect.addEventListener('change', updateColumns);
  tabSelect.addEventListener('change', updateColumns);
  populateRows("Memories", 1);

  const parameters = new URLSearchParams(window.location.search);
  const requestedTab = parameters.get("tab")?.toLowerCase();
  const tab = requestedTab === "trauma" ? "Trauma" : "Memories";
  const availableRows = rowsForTab(tab);
  const requestedRow = Number.parseInt(parameters.get("row") || "1", 10);
  const requestedColumn = Number.parseInt(
    parameters.get("col") || "1",
    10
  );
  const row = availableRows.includes(requestedRow) ? requestedRow : 1;
  const column = [1, 2, 3, 4].includes(requestedColumn)
    ? requestedColumn
    : 1;
  const initialQuery = parameters.get("cg") || parameters.get("q") || "";
  const hasLocationParameters = ["tab", "row", "col"].every(
    (parameter) => parameters.has(parameter)
  );
  const hasValidLocationParameters =
    hasLocationParameters &&
    ["memories", "trauma"].includes(requestedTab) &&
    availableRows.includes(requestedRow) &&
    [1, 2, 3, 4].includes(requestedColumn);

  tabSelect.value = tab;
  populateRows(tab, row);
  columnSelect.value = String(column);
  updateColumns();

  const initialRecord = hasValidLocationParameters
    ? recordsByPosition.get(
        positionKey(tab, row, column)
      )
    : null;

  const restoreSearch = (query) => {
    searchInput.value = query;
    const matches = applySearch({ updateUrl: false });
    const pick = parameters.get("pick");
    // Old search links stored the selected hit in tab/row/col.
    const legacyHit = !parameters.has("cg") && matches.includes(initialRecord);
    const hit = legacyHit
      ? initialRecord
      : matches.find((record) => resultKey(record) === pick);
    if (hit) selectSearchRecord(hit, { updateUrl: false });
  };

  if (initialRecord) locateRecord(initialRecord);
  if (initialQuery.trim()) restoreSearch(initialQuery);

  if (document.readyState === 'complete') return;
  window.addEventListener("pageshow", () => {
    if (searchInput.value.trim()) {
      return;
    }

    const quartoSearchMark = document.querySelector("main mark");
    const recoveredQuery = normalizeText(
      quartoSearchMark?.textContent || ""
    );

    if (recoveredQuery) {
      restoreSearch(recoveredQuery);
      replaceUrl();
    }
  }, { once: true });
  }
  layout?.addEventListener('gallery-layout', loadGallery);
  loadGallery();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, {
      once: true
    });
  } else {
    initialize();
  }
})();
