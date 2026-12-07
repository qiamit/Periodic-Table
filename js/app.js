/* Elementa Lab — Main Interactive Application Controller */
(function () {
  const PT = window.PTApp;

  // ==================== APPLICATION STATE ====================
  const state = {
    lang: "en",             // 'en' | 'hi'
    theme: "dark",          // 'dark' | 'light'
    view: "table",          // 'table' | 'lab' | 'compare'
    tempK: 298,             // Main periodic table temperature in Kelvin
    tempUnit: "K",          // 'K' | 'C' | 'F'
    colorMode: "category",  // 'category' | 'heatmap'
    categoryFilter: null,   // category slug or null
    stateFilter: null,      // 'solid' | 'liquid' | 'gas' | 'unknown' | null

    // Modal state
    modalZ: null,
    modalTab: "overview",   // 'overview' | 'molecular' | 'history' | 'compounds'

    // Reaction Lab state (pre-loaded with Na + O + H so user immediately sees NaOH & friends!)
    labItems: [
      { kind: "element", id: "Na" },
      { kind: "element", id: "O" },
      { kind: "element", id: "H" }
    ],
    labTempK: 298,
    labEnvs: ["aqueous", "air"],
    labPickerTab: "elements", // 'elements' | 'compounds'
    labPickerQuery: "",

    // Compare state (pre-loaded with Na, Fe, Au, Hg for rich instant comparison)
    compareList: ["Na", "Fe", "Hg", "C"]
  };

  const TEMP_PRESETS = [
    { k: 0, en: "Absolute Zero (0 K)", hi: "परम शून्य (0 K)" },
    { k: 4, en: "Liquid He (4 K)", hi: "द्रव हीलियम (4 K)" },
    { k: 77, en: "Liquid N₂ (77 K)", hi: "द्रव N₂ (77 K)" },
    { k: 195, en: "Dry Ice (195 K)", hi: "शुष्क बर्फ (195 K)" },
    { k: 273, en: "Ice Melts (273 K)", hi: "बर्फ गलनांक (273 K)" },
    { k: 298, en: "Room Temp (298 K)", hi: "कमरे का ताप (298 K)" },
    { k: 373, en: "Water Boils (373 K)", hi: "उबलता जल (373 K)" },
    { k: 950, en: "Molten Al (950 K)", hi: "पिघला Al (950 K)" },
    { k: 1473, en: "Lava (1473 K)", hi: "लावा (1473 K)" },
    { k: 1811, en: "Iron Melts (1811 K)", hi: "पिघला लोहा (1811 K)" },
    { k: 3695, en: "Tungsten Melts (3695 K)", hi: "टंगस्टन गलनांक (3695 K)" },
    { k: 5778, en: "Sun Surface (5778 K)", hi: "सूर्य सतह (5778 K)" }
  ];

  // Cached DOM references
  const tileMap = {}; // z -> DOM button element

  function t(key) {
    return (PT.I18N[state.lang] && PT.I18N[state.lang][key]) || PT.I18N.en[key] || key;
  }

  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stateLabel(st) {
    if (st === "solid") return t("solid");
    if (st === "liquid") return t("liquid");
    if (st === "gas") return t("gas");
    return t("unknown");
  }

  function stateShort(st) {
    if (st === "solid") return "S";
    if (st === "liquid") return "L";
    if (st === "gas") return "G";
    return "?";
  }

  function stateEmoji(st) {
    if (st === "solid") return "🧊";
    if (st === "liquid") return "💧";
    if (st === "gas") return "💨";
    return "❓";
  }

  function getThermalRegime(tempK) {
    if (tempK < 200) return state.lang === "hi" ? "अतिशीत (Cryogenic)" : "Cryogenic (<200 K)";
    if (tempK <= 320) return state.lang === "hi" ? "सामान्य / परिवेशी" : "Cold / Ambient";
    if (tempK <= 600) return state.lang === "hi" ? "गर्म / तापित" : "Warm / Heated";
    if (tempK <= 1500) return state.lang === "hi" ? "उच्च ताप / भट्ठी" : "High Temp / Furnace";
    return state.lang === "hi" ? "अत्यंत उच्च / आर्क" : "Extreme / Arc Plasma";
  }

  // ==================== STATIC TEXT I18N SYNC ====================
  function updateStaticTranslations() {
    const map = {
      txtAppTitle: "appTitle",
      txtTabTable: "tabTable",
      txtTabLab: "tabLab",
      txtTabCompare: "tabCompare",
      txtSignInBtn: "signInBtn",
      txtAllStates: "allStates",
      txtSolidLabel: "solid",
      txtLiquidLabel: "liquid",
      txtGasLabel: "gas",
      txtUnknownLabel: "unknown",
      btnModeCategory: "viewCategory",
      btnModeHeatmap: "viewHeatmap",
      txtLabHeading: "labHeading",
      txtLabSubheading: "labSubheading",
      txtQuickExperiments: "quickExperiments",
      txtChamberTitle: "chamberTitle",
      btnClearChamber: "clearChamber",
      tabPickElements: "pickElements",
      tabPickCompounds: "pickCompounds",
      txtLabTempTitle: "labTempTitle",
      txtLabEnvTitle: "labEnvTitle",
      txtCompareHeading: "compareHeading",
      txtCompareDesc: "compareDesc",
      btnClearCompare: "clearCompare",
      mTabOverview: "tabOverview",
      mTabMolecular: "tabMolecular",
      mTabHistory: "tabHistory",
      mTabCompounds: "tabCompounds",
      mTabReactivity: "tabReactivity"
    };
    Object.keys(map).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(map[id]);
    });

    document.title = t("appTitle");
    const gs = document.getElementById("globalSearch");
    if (gs) gs.placeholder = t("searchPlaceholder");
    const ps = document.getElementById("pickerSearch");
    if (ps) ps.placeholder = t("filterPicker");
    updateViewDropdownLabel();
  }

  function closeAllDropdowns(exceptId) {
    ["viewDropdownMenu", "categoryDropdownMenu", "presetDropdownMenu", "stateDropdownMenu"].forEach(id => {
      if (id === exceptId) return;
      const menu = document.getElementById(id);
      if (menu) menu.classList.add("hidden");
      const btn = document.getElementById(id.replace("Menu", "Btn"));
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function toggleDropdown(menuId) {
    const menu = document.getElementById(menuId);
    const btn = document.getElementById(menuId.replace("Menu", "Btn"));
    if (!menu) return;
    const willOpen = menu.classList.contains("hidden");
    closeAllDropdowns(menuId);
    menu.classList.toggle("hidden", !willOpen);
    if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  }

  function updateViewDropdownLabel() {
    const iconEl = document.getElementById("viewDropdownIcon");
    const lblEl = document.getElementById("viewDropdownLabel");
    if (!iconEl || !lblEl) return;
    if (state.view === "table") {
      iconEl.textContent = "⚛️";
      lblEl.textContent = t("tabTable");
    } else if (state.view === "lab") {
      iconEl.textContent = "🧪";
      lblEl.textContent = t("tabLab");
    } else {
      iconEl.textContent = "⚖️";
      lblEl.textContent = t("tabCompare");
    }
    document.querySelectorAll("#viewDropdownMenu .dd-option").forEach(opt => {
      opt.classList.toggle("active", opt.dataset.view === state.view);
    });
  }

  // ==================== VIEW 1: PERIODIC TABLE ====================
  function renderTempPresets() {
    const menu = document.getElementById("presetDropdownMenu");
    if (!menu) return;
    menu.innerHTML = TEMP_PRESETS.map(p => {
      const active = Math.abs(state.tempK - p.k) <= 2 ? "active" : "";
      const label = state.lang === "hi" ? p.hi : p.en;
      return `<button type="button" class="dd-option ${active}" data-preset-k="${p.k}">
        <span class="dd-opt-left">${esc(label)}</span>
        <span class="dd-sub-val">${esc(PT.formatTemp(p.k, state.tempUnit))}</span>
      </button>`;
    }).join("");
    updatePresetDropdownLabel();
  }

  function updatePresetDropdownLabel() {
    const lbl = document.getElementById("presetDropdownLabel");
    if (!lbl) return;
    const match = TEMP_PRESETS.find(p => Math.abs(p.k - state.tempK) <= 2);
    if (match) {
      lbl.textContent = state.lang === "hi" ? match.hi : match.en;
    } else {
      lbl.textContent = `${t("customTemp")} (${PT.formatTemp(state.tempK, state.tempUnit)})`;
    }
  }

  function renderCategoryBar() {
    const menu = document.getElementById("categoryDropdownMenu");
    const lbl = document.getElementById("categoryDropdownLabel");
    const dot = document.getElementById("categoryDropdownDot");
    const btn = document.getElementById("categoryDropdownBtn");
    if (!menu) return;

    const catCounts = {};
    PT.ELEMENTS.forEach(el => { catCounts[el.cat] = (catCounts[el.cat] || 0) + 1; });

    const allActive = state.categoryFilter === null ? "active" : "";
    let html = `<button type="button" class="dd-option ${allActive}" data-cat="">
      <span class="dd-opt-left"><span class="cat-dot" style="background:var(--accent)"></span> ${esc(t("allCategories"))}</span>
      <strong class="dd-count">118</strong>
    </button>`;

    Object.keys(PT.CATEGORIES).forEach(slug => {
      const c = PT.CATEGORIES[slug];
      const act = state.categoryFilter === slug ? "active" : "";
      const label = state.lang === "hi" ? c.hi : c.en;
      html += `<button type="button" class="dd-option ${act}" data-cat="${slug}">
        <span class="dd-opt-left"><span class="cat-dot" style="background:${c.color}"></span> ${esc(label)}</span>
        <strong class="dd-count">${catCounts[slug] || 0}</strong>
      </button>`;
    });
    menu.innerHTML = html;

    if (state.categoryFilter && PT.CATEGORIES[state.categoryFilter]) {
      const c = PT.CATEGORIES[state.categoryFilter];
      if (lbl) lbl.textContent = state.lang === "hi" ? c.hi : c.en;
      if (dot) dot.style.background = c.color;
      if (btn) btn.classList.add("has-filter");
    } else {
      if (lbl) lbl.textContent = t("allCategories");
      if (dot) dot.style.background = "var(--accent)";
      if (btn) btn.classList.remove("has-filter");
    }
  }

  function buildPeriodicTableGrid() {
    const grid = document.getElementById("ptableGrid");
    grid.innerHTML = "";

    // Group column headers (1..18)
    for (let col = 1; col <= 18; col++) {
      const gh = document.createElement("div");
      gh.className = "pt-group-label";
      gh.style.gridRow = "1";
      gh.style.gridColumn = String(col);
      gh.textContent = String(col);
      grid.appendChild(gh);
    }

    // Lanthanide & Actinide placeholder slots in main table (row+1 because row 1 is group labels)
    const laSlot = document.createElement("div");
    laSlot.className = "fblock-marker cat-lanthanide";
    laSlot.style.gridRow = "7"; // Period 6 + 1
    laSlot.style.gridColumn = "3";
    laSlot.innerHTML = `<span>57–71</span><small>La–Lu</small>`;
    laSlot.addEventListener("click", () => {
      state.categoryFilter = state.categoryFilter === "lanthanide" ? null : "lanthanide";
      renderCategoryBar();
      updateTableVisuals();
    });
    grid.appendChild(laSlot);

    const acSlot = document.createElement("div");
    acSlot.className = "fblock-marker cat-actinide";
    acSlot.style.gridRow = "8"; // Period 7 + 1
    acSlot.style.gridColumn = "3";
    acSlot.innerHTML = `<span>89–103</span><small>Ac–Lr</small>`;
    acSlot.addEventListener("click", () => {
      state.categoryFilter = state.categoryFilter === "actinide" ? null : "actinide";
      renderCategoryBar();
      updateTableVisuals();
    });
    grid.appendChild(acSlot);

    // f-block Row Labels
    const laLbl = document.createElement("div");
    laLbl.className = "fblock-row-label";
    laLbl.style.gridRow = "10";
    laLbl.style.gridColumn = "1 / span 3";
    laLbl.id = "lblLanthanides";
    laLbl.textContent = t("lanthanides");
    grid.appendChild(laLbl);

    const acLbl = document.createElement("div");
    acLbl.className = "fblock-row-label";
    acLbl.style.gridRow = "11";
    acLbl.style.gridColumn = "1 / span 3";
    acLbl.id = "lblActinides";
    acLbl.textContent = t("actinides");
    grid.appendChild(acLbl);

    // 118 Element Tiles
    PT.ELEMENTS.forEach(el => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `el-tile cat-${el.cat}`;
      btn.dataset.z = String(el.z);
      btn.dataset.sym = el.sym;
      btn.style.gridRow = String(el.row + 1);
      btn.style.gridColumn = String(el.col);

      const catColor = PT.CATEGORIES[el.cat].color;
      btn.style.setProperty("--cat-color", catColor);

      btn.innerHTML = `
        <div class="tile-top">
          <span class="tile-z">${el.z}</span>
          <span class="tile-state-badge" title="">S</span>
        </div>
        <div class="tile-sym">${el.sym}</div>
        <div class="tile-name">${esc(state.lang === "hi" ? el.hi : el.name)}</div>
        <div class="tile-mass">${el.mass}</div>
        <span class="tile-quick-add" data-quick-lab="${el.sym}" title="${esc(t("addToLab"))}">+</span>
      `;

      btn.addEventListener("click", (e) => {
        const quickBtn = e.target.closest("[data-quick-lab]");
        if (quickBtn) {
          e.stopPropagation();
          toggleLabItem("element", el.sym);
          updateTableVisuals();
          return;
        }
        openElementModal(el.z);
      });

      grid.appendChild(btn);
      tileMap[el.z] = btn;
    });

    updateTableVisuals();
  }

  function updateTableVisuals() {
    const counts = { solid: 0, liquid: 0, gas: 0, unknown: 0 };
    const labElemSet = new Set(state.labItems.filter(i => i.kind === "element").map(i => i.id));
    const grid = document.getElementById("ptableGrid");
    grid.classList.toggle("heatmap-mode", state.colorMode === "heatmap");

    const laLbl = document.getElementById("lblLanthanides");
    const acLbl = document.getElementById("lblActinides");
    if (laLbl) laLbl.textContent = t("lanthanides");
    if (acLbl) acLbl.textContent = t("actinides");

    PT.ELEMENTS.forEach(el => {
      const st = PT.getElementStateAtTemp(el, state.tempK);
      counts[st]++;
      const tile = tileMap[el.z];
      if (!tile) return;

      tile.dataset.state = st;
      const badge = tile.querySelector(".tile-state-badge");
      if (badge) {
        badge.textContent = stateShort(st);
        badge.title = stateLabel(st);
      }
      const nameEl = tile.querySelector(".tile-name");
      if (nameEl) {
        nameEl.textContent = state.lang === "hi" ? el.hi : el.name;
      }
      const qAdd = tile.querySelector(".tile-quick-add");
      if (qAdd) {
        const inLab = labElemSet.has(el.sym);
        qAdd.textContent = inLab ? "✓" : "+";
        qAdd.classList.toggle("added", inLab);
      }

      // Filtering highlight/dim
      let dimmed = false;
      if (state.categoryFilter && el.cat !== state.categoryFilter) dimmed = true;
      if (state.stateFilter && st !== state.stateFilter) dimmed = true;
      tile.classList.toggle("dimmed", dimmed);
    });

    document.getElementById("cntSolid").textContent = counts.solid;
    document.getElementById("cntLiquid").textContent = counts.liquid;
    document.getElementById("cntGas").textContent = counts.gas;
    document.getElementById("cntUnknown").textContent = counts.unknown;

    // Sync state dropdown option highlights & trigger button label
    document.querySelectorAll("#stateDropdownMenu [data-state-filter]").forEach(btn => {
      const fVal = btn.dataset.stateFilter || null;
      btn.classList.toggle("active", state.stateFilter === fVal);
    });
    const stBtn = document.getElementById("stateDropdownBtn");
    const stLbl = document.getElementById("stateDropdownLabel");
    if (stLbl && stBtn) {
      if (state.stateFilter) {
        stLbl.textContent = `${stateLabel(state.stateFilter)} (${counts[state.stateFilter]})`;
        stBtn.classList.add("has-filter");
      } else {
        stLbl.textContent = t("statesBtn");
        stBtn.classList.remove("has-filter");
      }
    }

    // Update temp readouts
    const numInput = document.getElementById("tempNumberInput");
    if (document.activeElement !== numInput) {
      numInput.value = PT.convertFromKelvin(state.tempK, state.tempUnit);
    }
    const slider = document.getElementById("tempSlider");
    slider.value = PT.tempKToSlider(state.tempK);

    const sec = document.getElementById("tempSecondaryReadout");
    const cVal = (state.tempK - 273.15).toFixed(1);
    const fVal = ((state.tempK - 273.15) * 9 / 5 + 32).toFixed(1);
    if (state.tempUnit === "K") sec.textContent = `${cVal}°C • ${fVal}°F`;
    else if (state.tempUnit === "C") sec.textContent = `${state.tempK} K • ${fVal}°F`;
    else sec.textContent = `${state.tempK} K • ${cVal}°C`;

    // Highlight matching temp preset in dropdown & update trigger label
    document.querySelectorAll("#presetDropdownMenu [data-preset-k]").forEach(btn => {
      btn.classList.toggle("active", Math.abs(Number(btn.dataset.presetK) - state.tempK) <= 2);
    });
    updatePresetDropdownLabel();
  }

  // ==================== ELEMENT ENCYCLOPEDIA MODAL ====================
  function openElementModal(z, defaultTab) {
    const el = PT.ELEMENT_BY_Z[z];
    if (!el) return;
    state.modalZ = z;
    if (defaultTab) state.modalTab = defaultTab;

    const backdrop = document.getElementById("elementModalBackdrop");
    backdrop.classList.remove("hidden");
    document.body.classList.add("modal-open");

    renderElementModal();
    if (PT.firebase && PT.firebase.trackEvent) {
      PT.firebase.trackEvent("view_element", { symbol: el.sym, atomic_number: el.z });
    }
  }

  function closeElementModal() {
    PT.stopBohr();
    state.modalZ = null;
    document.getElementById("elementModalBackdrop").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  function renderElementModal() {
    const el = PT.ELEMENT_BY_Z[state.modalZ];
    if (!el) return;
    const prof = PT.ELEMENT_PROFILES[el.sym] || {};
    const cat = PT.CATEGORIES[el.cat];
    const st = PT.getElementStateAtTemp(el, state.tempK);

    // Update top buttons
    const inLab = state.labItems.some(i => i.kind === "element" && i.id === el.sym);
    const addLabBtn = document.getElementById("modalAddLabBtn");
    addLabBtn.textContent = inLab ? `🧪 ${t("inLab")}` : `🧪 ${t("addToLab")}`;
    addLabBtn.classList.toggle("added", inLab);

    const cmpBtn = document.getElementById("modalCompareBtn");
    const inCmp = state.compareList.includes(el.sym);
    cmpBtn.textContent = inCmp ? `⚖️ ${t("compareBtn")} ✓` : `⚖️ ${t("compareBtn")}`;

    // Hero Section
    const hero = document.getElementById("modalHero");
    hero.innerHTML = `
      <div class="modal-el-card" style="--cat-color:${cat.color}">
        <div class="mec-top">
          <span>#${el.z}</span>
          <span class="mec-mass">${el.mass} u</span>
        </div>
        <div class="mec-sym">${el.sym}</div>
        <div class="mec-cfg">${esc(el.cfg)}</div>
      </div>
      <div class="modal-el-meta">
        <div class="modal-title-row">
          <h2 id="modalElName">${esc(el.name)} <span class="hi-sub">(${esc(el.hi)})</span></h2>
        </div>
        <div class="modal-badges">
          <span class="pill-badge" style="border-color:${cat.color};color:${cat.color}">${esc(state.lang === "hi" ? cat.hi : cat.en)}</span>
          <span class="pill-badge state-chip-${st}">${stateEmoji(st)} ${esc(stateLabel(st))} @ ${esc(PT.formatTemp(state.tempK, state.tempUnit))}</span>
          <span class="pill-badge muted">${esc(el.blk)}-block • Group ${el.grp || "f-block"} • Period ${el.per}</span>
        </div>
        <div class="modal-quick-facts">
          <span><strong>${esc(t("discoveredBy"))}:</strong> ${esc(el.disc)} (${esc(el.year)})</span>
          <span><strong>${esc(t("cosmicOrigin"))}:</strong> ${esc(el.cosmic)}</span>
        </div>
      </div>
    `;

    // Tabs active state
    document.querySelectorAll(".modal-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mtab === state.modalTab);
    });

    PT.stopBohr();
    const body = document.getElementById("modalBody");

    if (state.modalTab === "overview") {
      renderModalOverview(body, el, prof, st);
    } else if (state.modalTab === "molecular") {
      renderModalMolecular(body, el, prof);
    } else if (state.modalTab === "history") {
      renderModalHistory(body, el, prof);
    } else if (state.modalTab === "compounds") {
      renderModalCompounds(body, el);
    } else if (state.modalTab === "reactivity") {
      renderModalReactivity(body, el);
    }
  }

  function renderModalOverview(body, el, prof, st) {
    // Phase ruler calculation (0..6000 K)
    const maxScale = 6000;
    const mpPct = el.mp != null ? Math.min(100, (el.mp / maxScale) * 100) : null;
    const bpPct = el.bp != null ? Math.min(100, (el.bp / maxScale) * 100) : null;
    const curPct = Math.min(100, (state.tempK / maxScale) * 100);

    let barSegs = "";
    if (el.heQuantumLiquid) {
      barSegs = `<div class="pr-seg pr-liquid" style="left:0%;width:${bpPct}%"></div>
                 <div class="pr-seg pr-gas" style="left:${bpPct}%;width:${100 - bpPct}%"></div>`;
    } else if (el.sublimes && bpPct != null) {
      barSegs = `<div class="pr-seg pr-solid" style="left:0%;width:${bpPct}%"></div>
                 <div class="pr-seg pr-gas" style="left:${bpPct}%;width:${100 - bpPct}%"></div>`;
    } else if (mpPct != null && bpPct != null) {
      barSegs = `<div class="pr-seg pr-solid" style="left:0%;width:${mpPct}%"></div>
                 <div class="pr-seg pr-liquid" style="left:${mpPct}%;width:${Math.max(0.6, bpPct - mpPct)}%"></div>
                 <div class="pr-seg pr-gas" style="left:${bpPct}%;width:${100 - bpPct}%"></div>`;
    } else {
      barSegs = `<div class="pr-seg pr-unknown" style="left:0%;width:100%"></div>`;
    }

    const specialPhaseNote = el.heQuantumLiquid
      ? (state.lang === "hi"
        ? "विशेष क्वांटम तथ्य: 1 atm दाब पर हीलियम 0 K पर भी ठोस नहीं जमता — यह द्रव रहता है!"
        : "Quantum Fact: At 1 atm, Helium never freezes even at 0 K due to zero-point energy — it stays liquid down to absolute zero!")
      : (el.sublimes
        ? (state.lang === "hi"
          ? `ऊर्ध्वपातन (Sublimation): 1 atm पर यह सीधे ठोस से गैस में बदलता है (${PT.formatTemp(el.bp, state.tempUnit)})।`
          : `Sublimation: At 1 atm, this element sublimes directly from Solid to Gas at ${PT.formatTemp(el.bp, state.tempUnit)}!`)
        : "");

    const valence = el.shells && el.shells.length ? el.shells[el.shells.length - 1] : "—";
    const liqSpan = (el.mp != null && el.bp != null && !el.sublimes) ? `${Math.round(el.bp - el.mp)} K` : (el.sublimes ? "Sublimes (0 K)" : "—");
    const stpState = PT.getElementStateAtTemp(el, 298);
    const nature = ["alkali-metal","alkaline-earth","transition-metal","post-transition","lanthanide","actinide"].includes(el.cat)
      ? (state.lang === "hi" ? "धातु (Metallic)" : "Metallic")
      : (el.cat === "metalloid" ? (state.lang === "hi" ? "उपधातु (Semiconductor)" : "Metalloid / Semiconductor") : (state.lang === "hi" ? "अधातु (Nonmetallic)" : "Nonmetallic"));

    const usesHtml = (prof.uses || []).map(u => `<li>${esc(u)}</li>`).join("");

    body.innerHTML = `
      <div class="phase-ruler-card">
        <div class="pr-head">
          <h4>🌡️ ${esc(t("phaseRuler"))}</h4>
          <span class="pr-live-state state-chip-${st}">${stateEmoji(st)} ${esc(t("currentTemp"))}: ${esc(PT.formatTemp(state.tempK, state.tempUnit))} → <strong>${esc(stateLabel(st))}</strong></span>
        </div>
        <div class="pr-track">
          ${barSegs}
          <div class="pr-pin" style="left:${curPct}%" title="${esc(PT.formatTemp(state.tempK, state.tempUnit))}">
            <span class="pr-pin-label">${esc(PT.formatTemp(state.tempK, state.tempUnit))}</span>
          </div>
        </div>
        <div class="pr-ticks">
          <span>0 K</span>
          <span>${el.sublimes ? esc(t("sublimationPoint")) : esc(t("meltingPoint"))}: <strong>${el.heQuantumLiquid ? "Does not freeze @ 1 atm" : esc(PT.formatTemp(el.mp, state.tempUnit))}</strong></span>
          <span>${esc(t("boilingPoint"))}: <strong>${esc(PT.formatTemp(el.bp, state.tempUnit))}</strong></span>
          <span>6000 K</span>
        </div>
        <div class="modal-temp-scrubber">
          <input type="range" id="modalTempSlider" class="thermal-slider" min="0" max="1000" value="${PT.tempKToSlider(state.tempK)}" aria-label="Test temperature for this element" />
          <div class="modal-temp-jumps">
            <button type="button" class="mini-chip" data-mjump="0">0 K</button>
            <button type="button" class="mini-chip" data-mjump="298">Room (298 K)</button>
            ${el.mp != null ? `<button type="button" class="mini-chip" data-mjump="${Math.round(el.mp + 2)}">MP (${Math.round(el.mp)} K)</button>` : ""}
            ${el.bp != null ? `<button type="button" class="mini-chip" data-mjump="${Math.min(6000, Math.round(el.bp + 5))}">BP (${Math.round(el.bp)} K)</button>` : ""}
          </div>
        </div>
        ${specialPhaseNote ? `<div class="special-note-box">✨ ${esc(specialPhaseNote)}</div>` : ""}
      </div>

      <div class="props-grid">
        <div class="prop-item"><span>${esc(t("atomicMass"))}</span><strong>${el.mass} u</strong></div>
        <div class="prop-item"><span>${esc(t("density"))}</span><strong>${el.dens != null ? el.dens + (el.bp && el.bp < 298 ? " g/L" : " g/cm³") : "—"}</strong></div>
        <div class="prop-item"><span>${esc(t("electronegativity"))}</span><strong>${el.en != null ? el.en + " (Pauling)" : "—"}</strong></div>
        <div class="prop-item"><span>${esc(t("ionizationEnergy"))}</span><strong>${el.ie != null ? el.ie + " kJ/mol" : "—"}</strong></div>
        <div class="prop-item"><span>${esc(t("atomicRadius"))}</span><strong>${el.rad != null ? el.rad + " pm" : "—"}</strong></div>
        <div class="prop-item"><span>${esc(t("oxidationStates"))}</span><strong>${(el.ox || []).map(v => (v > 0 ? "+" + v : String(v))).join(", ")}</strong></div>
        <div class="prop-item"><span>${esc(t("valenceElectrons"))}</span><strong>${valence} e⁻ (${esc(el.cfg)})</strong></div>
        <div class="prop-item"><span>${esc(t("liquidRange"))}</span><strong>${esc(liqSpan)}</strong></div>
        <div class="prop-item"><span>${esc(t("phaseAtSTP"))}</span><strong>${stateEmoji(stpState)} ${esc(stateLabel(stpState))}</strong></div>
        <div class="prop-item"><span>${esc(t("metallicNature"))}</span><strong>${esc(nature)}</strong></div>
        <div class="prop-item"><span>${esc(t("crystalStructure"))}</span><strong>${esc(el.crystal)}</strong></div>
        <div class="prop-item"><span>${esc(t("blockGroupPeriod"))}</span><strong>${el.blk} / ${el.grp || "f"} / ${el.per}</strong></div>
      </div>

      <div class="info-two-col">
        <div class="info-card">
          <h4>🎯 ${esc(t("realWorldUses"))}</h4>
          <ul class="clean-list">${usesHtml}</ul>
        </div>
        <div class="info-card safety-card">
          <h4>🛡️ ${esc(t("bioSafety"))}</h4>
          <p>${esc(prof.bioSafety || "Standard chemical handling precautions apply.")}</p>
        </div>
      </div>
    `;

    const mSlider = document.getElementById("modalTempSlider");
    if (mSlider) {
      mSlider.addEventListener("input", (e) => {
        state.tempK = PT.sliderToTempK(e.target.value);
        updateTableVisuals();
        renderElementModal();
      });
    }
    body.querySelectorAll("[data-mjump]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.tempK = Math.max(0, Math.min(6000, Number(btn.dataset.mjump)));
        updateTableVisuals();
        renderElementModal();
      });
    });
  }

  function renderModalMolecular(body, el, prof) {
    const shellNames = ["K", "L", "M", "N", "O", "P", "Q"];
    const shellChips = (el.shells || []).map((cnt, idx) =>
      `<span class="shell-chip"><strong>${shellNames[idx]}</strong>: ${cnt}e⁻</span>`
    ).join("");

    body.innerHTML = `
      <div class="molecular-layout">
        <div class="bohr-card">
          <canvas id="bohrCanvas" width="270" height="270"></canvas>
          <div class="bohr-controls">
            <button class="action-pill small" id="btnToggleBohr">⏸ ${esc(t("pauseAnim"))}</button>
            <span class="muted-small">p⁺ = ${el.z} • e⁻ = ${el.z} • n⁰ ≈ ${Math.max(0, Math.round(el.mass) - el.z)}</span>
          </div>
          <div class="shell-chips-row">${shellChips}</div>
        </div>

        <div class="molecular-details">
          <div class="info-card">
            <h4>🧬 ${esc(t("electronConfig"))}</h4>
            <div class="mono-highlight">${esc(el.cfg)}</div>
            <p class="muted-small" style="margin-top:8px">
              <strong>${esc(t("oxidationStates"))}:</strong> ${(el.ox || []).map(v => (v > 0 ? "+" + v : String(v))).join(", ")} &nbsp;|&nbsp;
              <strong>${esc(t("crystalStructure"))}:</strong> ${esc(el.crystal)}
            </p>
          </div>

          <div class="info-card">
            <h4>⚛️ ${esc(t("molecularHistory"))}</h4>
            <p class="narrative-p">${esc(prof.molecular || "")}</p>
          </div>

          <div class="info-card">
            <h4>☢️ ${esc(t("isotopes"))}</h4>
            <p>${esc(prof.isotopes || "")}</p>
            <p class="muted-small" style="margin-top:8px"><strong>🌌 ${esc(t("cosmicOrigin"))}:</strong> ${esc(el.cosmic)}</p>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById("bohrCanvas");
    PT.startBohr(canvas, el);
    const toggleBtn = document.getElementById("btnToggleBohr");
    toggleBtn.addEventListener("click", () => {
      const playing = PT.toggleBohr();
      toggleBtn.textContent = playing ? `⏸ ${t("pauseAnim")}` : `▶ ${t("playAnim")}`;
    });
  }

  function renderModalHistory(body, el, prof) {
    body.innerHTML = `
      <div class="history-stack">
        <div class="history-meta-row">
          <div class="prop-item"><span>📅 ${esc(t("discoveryYear"))}</span><strong>${esc(el.year)}</strong></div>
          <div class="prop-item"><span>🔬 ${esc(t("discoveredBy"))}</span><strong>${esc(el.disc)}</strong></div>
          <div class="prop-item"><span>🌌 ${esc(t("cosmicOrigin"))}</span><strong>${esc(el.cosmic)}</strong></div>
        </div>

        <div class="info-card">
          <h4>📖 ${esc(t("etymology"))}</h4>
          <p class="narrative-p">${esc(prof.etymology || "")}</p>
        </div>

        <div class="info-card">
          <h4>🏛️ ${esc(t("discoveryStory"))}</h4>
          <p class="narrative-p">${esc(prof.history || "")}</p>
        </div>
      </div>
    `;
  }

  function renderModalCompounds(body, el) {
    const related = PT.COMPOUNDS.filter(c => c.elementList.includes(el.sym));
    const existingIds = new Set(PT.COMPOUNDS.map(c => c.id));

    // Auto-generate additional stoichiometric compounds for this element across key chemical partners!
    const isNonmetal = ["nonmetal", "halogen", "noble-gas"].includes(el.cat);
    const partnerList = isNonmetal
      ? ["H", "Na", "K", "Ca", "Mg", "Fe", "Al", "Cu", "C", "O", "F"].filter(s => s !== el.sym)
      : ["O", "Cl", "F", "Br", "S", "N", "C", "H"].filter(s => s !== el.sym);

    const predictedList = [];
    const seenPred = new Set(existingIds);
    if (PT.predictBinaryCompounds) {
      partnerList.forEach(pSym => {
        const res = PT.predictBinaryCompounds(el.sym, pSym, seenPred);
        (res.predictions || []).forEach(p => {
          if (p.cat === "Metallic Alloy") return;
          seenPred.add(p.id);
          predictedList.push(p);
        });
      });
    }

    // Find curated reactions involving this element or any of its compounds
    const relCompSet = new Set(related.map(c => c.id));
    const relatedRxns = (PT.REACTIONS || []).filter(r =>
      r.reactants.includes(el.sym) ||
      r.reactants.some(x => relCompSet.has(x)) ||
      (r.products || []).some(x => relCompSet.has(x)) ||
      (r.altElementSets || []).some(set => set.includes(el.sym))
    ).slice(0, 6);

    const quickPartners = isNonmetal
      ? [{ kind: "element", id: "Na" }, { kind: "element", id: "H" }, { kind: "element", id: "O" }, { kind: "element", id: "Fe" }, { kind: "compound", id: "NaOH" }, { kind: "compound", id: "H2O" }]
      : [{ kind: "element", id: "O" }, { kind: "element", id: "Cl" }, { kind: "element", id: "S" }, { kind: "element", id: "N" }, { kind: "compound", id: "H2O" }, { kind: "compound", id: "HCl" }, { kind: "compound", id: "NaOH" }];

    const quickHtml = quickPartners.filter(p => p.id !== el.sym).map(p =>
      `<button type="button" class="mini-chip" data-qcomb-kind="${p.kind}" data-qcomb-id="${esc(p.id)}">+ ${esc(p.id)}</button>`
    ).join("");

    const renderRichCard = (c, isPred) => {
      const cState = PT.getCompoundStateAtTemp(c, state.tempK);
      const envText = (c.conditions && c.conditions.env || []).map(id => {
        const obj = PT.ENVIRONMENTS.find(x => x.id === id);
        return obj ? `${obj.icon} ${state.lang === "hi" ? obj.hi.split(" (")[0] : obj.en.split(" (")[0]}` : id;
      }).join(", ");

      return `
        <div class="mini-compound-card ${isPred ? "pred-card" : ""}">
          <div class="mcc-top">
            <div>
              <span class="mcc-formula">${esc(c.formula)}</span>
              <span class="mcc-common">${esc(c.common)}</span>
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <span class="pill-badge small state-chip-${cState}">${stateEmoji(cState)} ${esc(stateLabel(cState))}</span>
              <span class="pill-badge small muted">${isPred ? esc(t("predictedBadge")) : esc(t("curatedBadge"))}</span>
            </div>
          </div>
          <div class="mcc-name">${esc(c.name)} <span class="hi-sub">• ${esc(c.hi)}</span></div>
          <div class="mcc-eq">${esc(c.formationEq)}</div>
          <div class="mcc-meta-strip">
            <span><strong>${esc(t("molarMass"))}:</strong> ${c.molarMass} g/mol</span>
            <span><strong>${esc(t("bondType"))}:</strong> ${esc(c.bond)}</span>
            <span><strong>${esc(t("geometry"))}:</strong> ${esc(c.geometry)}</span>
            <span><strong>MP/BP:</strong> ${esc(PT.formatTemp(c.mp, state.tempUnit))} / ${esc(PT.formatTemp(c.bp, state.tempUnit))}</span>
            <span><strong>${esc(t("acidBase"))}:</strong> ${esc(c.ph)}</span>
            ${c.conditions ? `<span><strong>${esc(t("condRequired"))}:</strong> ${esc(PT.formatTemp(c.conditions.minT, state.tempUnit))}–${esc(PT.formatTemp(c.conditions.maxT, state.tempUnit))} (${envText})</span>` : ""}
          </div>
          <p class="mcc-uses"><strong>🎯 ${esc(t("purposeOfUse"))}:</strong> ${esc(c.uses)}</p>
          <div class="mcc-foot">
            <span class="muted-small">🛡️ ${esc(c.safety)}</span>
            ${!isPred
              ? `<button class="text-btn accent" data-react-compound="${esc(c.id)}">${esc(t("openInLab"))}</button>`
              : `<button class="text-btn accent" data-pred-lab="${esc((c.elementList || []).join(","))}">${esc(t("openInLab"))}</button>`}
          </div>
        </div>
      `;
    };

    const curatedHtml = related.length > 0
      ? `<div class="modal-sec-label">✅ ${esc(t("verifiedCompounds"))} (${related.length})</div>
         <div class="modal-compounds-grid">${related.map(c => renderRichCard(c, false)).join("")}</div>`
      : "";

    const predictedHtml = predictedList.length > 0
      ? `<div class="modal-sec-label" style="margin-top:16px">🔬 ${esc(t("predictedCompounds"))} (${predictedList.length})</div>
         <div class="modal-compounds-grid">${predictedList.slice(0, 10).map(c => renderRichCard(c, true)).join("")}</div>`
      : (related.length === 0 ? `<div class="empty-box">${esc(t("noCuratedCompounds"))}</div>` : "");

    const rxnsHtml = relatedRxns.length > 0
      ? `<div class="modal-sec-label" style="margin-top:16px">⚡ ${esc(t("elementReactions"))} ${esc(el.name)} (${relatedRxns.length})</div>
         <div class="modal-rxns-list">${relatedRxns.map(r => `
           <div class="modal-rxn-row">
             <div>
               <div class="mr-eq">${esc(r.equation)}</div>
               <div class="muted-small">${esc(state.lang === "hi" ? r.typeHi : r.type)} • 🌡️ ${esc(PT.formatTemp(r.minT, state.tempUnit))}–${esc(PT.formatTemp(r.maxT, state.tempUnit))} • ${esc(state.lang === "hi" ? r.purposeHi : r.purpose)}</div>
             </div>
             <button type="button" class="action-pill small primary" data-sim-rxn="${esc(r.id)}">Simulate →</button>
           </div>
         `).join("")}</div>`
      : "";

    body.innerHTML = `
      <div class="modal-comp-header">
        <h4>🧪 ${esc(t("compoundsForEl"))} ${esc(el.name)} (${el.sym}) — <span>${related.length + Math.min(10, predictedList.length)}</span></h4>
        <button class="action-pill primary small" id="btnExploreElInLab">
          ⚛️ ${state.lang === "hi" ? `${el.sym} को रिएक्शन लैब में खोलें →` : `Combine ${el.sym} in Reaction Lab →`}
        </button>
      </div>
      <div class="quick-combine-strip">
        <span class="muted-small"><strong>⚡ ${esc(t("quickCombine"))} (${el.sym}):</strong></span>
        ${quickHtml}
      </div>
      ${curatedHtml}
      ${predictedHtml}
      ${rxnsHtml}
    `;

    document.getElementById("btnExploreElInLab").addEventListener("click", () => {
      if (!state.labItems.some(i => i.kind === "element" && i.id === el.sym)) {
        state.labItems.push({ kind: "element", id: el.sym });
      }
      closeElementModal();
      switchView("lab");
    });

    body.querySelectorAll("[data-qcomb-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.labItems = [
          { kind: "element", id: el.sym },
          { kind: btn.dataset.qcombKind, id: btn.dataset.qcombId }
        ];
        closeElementModal();
        switchView("lab");
      });
    });

    body.querySelectorAll("[data-react-compound]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.labItems = [{ kind: "compound", id: btn.dataset.reactCompound }];
        closeElementModal();
        switchView("lab");
      });
    });

    body.querySelectorAll("[data-pred-lab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const syms = btn.dataset.predLab.split(",").filter(Boolean);
        state.labItems = syms.map(s => ({ kind: "element", id: s }));
        closeElementModal();
        switchView("lab");
      });
    });

    body.querySelectorAll("[data-sim-rxn]").forEach(btn => {
      btn.addEventListener("click", () => {
        const r = PT.REACTIONS.find(x => x.id === btn.dataset.simRxn);
        if (!r) return;
        state.labItems = r.reactants.map(id => ({
          kind: PT.ELEMENT_BY_SYM[id] ? "element" : "compound",
          id
        }));
        state.labTempK = Math.round(((r.minT || 298) + Math.min(r.maxT || 1000, (r.minT || 298) + 200)) / 2);
        state.labEnvs = r.reqEnvs && r.reqEnvs.length ? [...r.reqEnvs] : ["air"];
        closeElementModal();
        switchView("lab");
      });
    });
  }

  function renderModalReactivity(body, el) {
    const nobleMetals = new Set(["Au", "Pt", "Ir", "Os", "Rh", "Ru", "Pd", "Ag"]);
    const amphoteric = new Set(["Al", "Zn", "Be", "Ga", "Sn", "Pb", "Cr", "Sb", "As", "Si", "B", "Ge"]);

    let airDesc, waterDesc, acidDesc, baseDesc, halDesc;
    if (el.cat === "noble-gas") {
      airDesc = "Chemically inert in air/O₂ due to closed valence shell; does not oxidize or burn.";
      waterDesc = "Does not react with water; slightly soluble physically (solubility increases down Group 18).";
      acidDesc = "Unreactive with all mineral acids, including Aqua Regia.";
      baseDesc = "Unreactive with aqueous or molten alkalis.";
      halDesc = ["Xe", "Kr", "Rn"].includes(el.sym)
        ? "Heavy noble gas — CAN react with Fluorine (F₂) under UV light or high pressure/temp to form XeF₂, XeF₄, KrF₂!"
        : "Completely inert even toward Fluorine under standard chemical conditions.";
    } else if (el.cat === "alkali-metal") {
      airDesc = `Tarnishes instantaneously in air; burns vigorously when heated to form oxides (${el.sym}₂O), peroxides, or superoxides.`;
      waterDesc = `Reacts violently/exothermically with cold water: 2${el.sym} + 2H₂O → 2${el.sym}OH + H₂↑ (ignites H₂ for K, Rb, Cs!).`;
      acidDesc = "Reacts explosively with dilute acids liberating H₂ gas and forming soluble +1 salts.";
      baseDesc = "Forms strongly alkaline hydroxides; reacts with aqueous bases via their water content.";
      halDesc = `Reacts vigorously with all halogens (F₂, Cl₂, Br₂, I₂) yielding high-melting ionic halides (${el.sym}X).`;
    } else if (el.cat === "alkaline-earth") {
      airDesc = `Forms protective basic oxide layer (${el.sym}O) in air; burns with brilliant colored flame when ignited.`;
      waterDesc = el.sym === "Be"
        ? "Does not react with water or steam due to tough BeO passivation film."
        : (el.sym === "Mg" ? "Reacts slowly with cold water, briskly with hot steam to yield MgO + H₂↑." : `Reacts readily with cold water forming ${el.sym}(OH)₂ + H₂↑.`);
      acidDesc = `Dissolves rapidly in dilute HCl and H₂SO₄ releasing H₂ gas and forming divalent ${el.sym}²⁺ salts.`;
      baseDesc = el.sym === "Be" ? "Amphoteric — dissolves in hot NaOH forming beryllate [Be(OH)₄]²⁻ + H₂." : "Generally unreactive with strong bases (basic metal).";
      halDesc = `Combines readily upon warming with halogens to form ionic ${el.sym}X₂ salts.`;
    } else if (el.cat === "halogen") {
      airDesc = "Does not burn directly in O₂, though reactive halogen oxides (ClO₂, I₂O₅) form indirectly.";
      waterDesc = el.sym === "F" ? "Oxidizes water violently producing HF + O₂ + O₃!" : `Disproportionates partially in water to form hydrohalic acid (H${el.sym}) and hypohalous acid (HO${el.sym}).`;
      acidDesc = "Resists mineral acids; strong oxidizer (reactivity decreases F₂ > Cl₂ > Br₂ > I₂).";
      baseDesc = `Disproportionates in cold NaOH to bleach/hypohalite (Na${el.sym}O), and in hot NaOH (>340 K) to halate (Na${el.sym}O₃)!`;
      halDesc = "Forms covalent interhalogen compounds (e.g., ClF₃, BrF₅, ICl) with other halogens.";
    } else if (el.cat === "nonmetal") {
      airDesc = el.sym === "O" ? "Supports combustion of nearly all elements; converts to O₃ under UV." : `Burns or oxidizes at elevated temperatures forming covalent acidic/neutral oxides.`;
      waterDesc = el.sym === "P" ? "Stored under water (white P) to block air ignition; inert to cold water." : "Generally unreactive with pure water at room temperature (dissolves physically).";
      acidDesc = "Does not displace H₂ from non-oxidizing acids; hot concentrated HNO₃/H₂SO₄ oxidizes C, S, P, Se to oxyacids.";
      baseDesc = el.sym === "P" || el.sym === "S" ? "Disproportionates in hot concentrated NaOH (e.g., white P yields PH₃ + NaH₂PO₂)." : "Generally unreactive with dilute bases.";
      halDesc = "Combines directly with F₂/Cl₂ to produce volatile molecular halides (e.g., SF₆, PCl₃, CCl₄, HCl).";
    } else if (nobleMetals.has(el.sym)) {
      airDesc = `Extraordinarily noble — resists oxidation and rust in air even at high temperatures!`;
      waterDesc = "Completely immune to cold water, boiling water, and high-pressure steam.";
      acidDesc = el.sym === "Ag"
        ? "Resists HCl, but dissolves in oxidizing HNO₃ (forming AgNO₃) and hot concentrated H₂SO₄."
        : "Impervious to single mineral acids; Au & Pt dissolve only in synergistic Aqua Regia (1 HNO₃ : 3 HCl)!";
      baseDesc = "Unreactive with aqueous alkalis (except slow attack by molten NaOH + oxidizers).";
      halDesc = "Attacked slowly by dry chlorine or fluorine at elevated temperatures forming precious-metal halides.";
    } else {
      airDesc = amphoteric.has(el.sym)
        ? `Forms a dense self-healing passive oxide skin (e.g., ${el.sym === "Cr" ? "Cr₂O₃ — giving stainless steel rust immunity!" : el.sym + " oxide"}) in air; oxidizes faster at high temp.`
        : `Tarnishes or forms surface oxides when heated in air/O₂ (multiple oxidation states: ${(el.ox || []).join(", ")}).`;
      waterDesc = "Resistant to cold water; many react with high-temperature steam (>700 K) to form metal oxides + H₂↑.";
      acidDesc = el.sym === "Cu"
        ? "Below H in reactivity series — resists dilute HCl, but dissolves in oxidizing HNO₃ and hot H₂SO₄."
        : `Reacts with dilute HCl/H₂SO₄ releasing H₂ gas (passivated by cold conc. HNO₃ for Cr, Fe, Al!).`;
      baseDesc = amphoteric.has(el.sym)
        ? `Amphoteric! Dissolves in hot concentrated NaOH/KOH releasing H₂ and forming complex hydroxo-anions.`
        : "Generally resistant to aqueous alkali solutions.";
      halDesc = `Reacts on heating with F₂, Cl₂, and Br₂ to produce colorful coordination/ionic metal halides.`;
    }

    // Same-group chemical siblings
    const siblings = el.grp
      ? PT.ELEMENTS.filter(other => other.grp === el.grp && other.z !== el.z)
      : PT.ELEMENTS.filter(other => other.cat === el.cat && Math.abs(other.z - el.z) <= 3 && other.z !== el.z);

    const sibHtml = siblings.map(s => `
      <button type="button" class="sibling-chip" data-jump-el="${s.z}" style="--cat-color:${PT.CATEGORIES[s.cat].color}">
        <strong>${s.sym}</strong>
        <span>#${s.z} ${esc(state.lang === "hi" ? s.hi : s.name)}</span>
      </button>
    `).join("");

    body.innerHTML = `
      <div class="reactivity-grid">
        <div class="react-card">
          <h4>🌬️ Air / Oxygen (O₂)</h4>
          <p>${esc(airDesc)}</p>
        </div>
        <div class="react-card">
          <h4>💧 Water &amp; Steam (H₂O)</h4>
          <p>${esc(waterDesc)}</p>
        </div>
        <div class="react-card">
          <h4>🧪 Acids (HCl / H₂SO₄ / HNO₃)</h4>
          <p>${esc(acidDesc)}</p>
        </div>
        <div class="react-card">
          <h4>🧼 Alkalis / Bases (NaOH)</h4>
          <p>${esc(baseDesc)}</p>
        </div>
        <div class="react-card full-span">
          <h4>⚡ Halogens (F₂, Cl₂, Br₂, I₂)</h4>
          <p>${esc(halDesc)}</p>
        </div>
      </div>

      ${siblings.length > 0 ? `
        <div class="info-card" style="margin-top:14px">
          <h4>🔗 ${esc(t("groupSiblings"))}</h4>
          <div class="siblings-row">${sibHtml}</div>
        </div>
      ` : ""}
    `;

    body.querySelectorAll("[data-jump-el]").forEach(btn => {
      btn.addEventListener("click", () => openElementModal(Number(btn.dataset.jumpEl)));
    });
  }

  // ==================== VIEW 2: COMPOUND & REACTION LAB ====================
  function toggleLabItem(kind, id) {
    const idx = state.labItems.findIndex(i => i.kind === kind && i.id === id);
    if (idx >= 0) {
      state.labItems.splice(idx, 1);
    } else {
      state.labItems.push({ kind, id });
    }
    updateLabBadge();
    if (state.view === "lab") renderLabAll();
  }

  function updateLabBadge() {
    ["labCountBadge", "labCountBadgeMenu"].forEach(id => {
      const badge = document.getElementById(id);
      if (badge) {
        badge.textContent = state.labItems.length;
        badge.classList.toggle("hidden", state.labItems.length === 0);
      }
    });
  }

  function renderLabPresets() {
    const wrap = document.getElementById("labPresetsList");
    wrap.innerHTML = PT.LAB_PRESETS.map((p, idx) =>
      `<button class="preset-chip" data-lab-preset="${idx}">${esc(state.lang === "hi" ? p.labelHi : p.labelEn)}</button>`
    ).join("");
  }

  function renderLabChamber() {
    const box = document.getElementById("chamberChips");
    if (state.labItems.length === 0) {
      box.innerHTML = `<div class="muted-small">${esc(t("chamberEmpty"))}</div>`;
      return;
    }
    box.innerHTML = state.labItems.map(item => {
      if (item.kind === "element") {
        const el = PT.ELEMENT_BY_SYM[item.id];
        const col = el ? PT.CATEGORIES[el.cat].color : "#38bdf8";
        return `
          <span class="chamber-chip el-chip" style="--chip-color:${col}">
            <strong>${esc(item.id)}</strong>
            <small>${esc(el ? (state.lang === "hi" ? el.hi : el.name) : "")}</small>
            <button class="chip-rm" data-rm-kind="element" data-rm-id="${esc(item.id)}" aria-label="Remove">×</button>
          </span>
        `;
      } else {
        const c = PT.COMPOUND_BY_ID[item.id];
        return `
          <span class="chamber-chip comp-chip">
            <strong>${esc(c ? c.formula : item.id)}</strong>
            <small>${esc(c ? c.common : "")}</small>
            <button class="chip-rm" data-rm-kind="compound" data-rm-id="${esc(item.id)}" aria-label="Remove">×</button>
          </span>
        `;
      }
    }).join("");
  }

  function renderLabPicker() {
    const grid = document.getElementById("pickerGrid");
    const q = state.labPickerQuery.trim().toLowerCase();

    document.querySelectorAll(".picker-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.picker === state.labPickerTab);
    });

    if (state.labPickerTab === "elements") {
      const selectedSet = new Set(state.labItems.filter(i => i.kind === "element").map(i => i.id));
      const list = PT.ELEMENTS.filter(el =>
        !q || el.sym.toLowerCase().includes(q) || el.name.toLowerCase().includes(q) || el.hi.toLowerCase().includes(q) || String(el.z) === q
      );
      grid.className = "picker-grid elements-picker";
      grid.innerHTML = list.map(el => {
        const active = selectedSet.has(el.sym) ? "selected" : "";
        const col = PT.CATEGORIES[el.cat].color;
        return `
          <button type="button" class="pick-el-btn ${active}" data-pick-kind="element" data-pick-id="${el.sym}" style="--cat-color:${col}">
            <span class="pe-z">${el.z}</span>
            <strong>${el.sym}</strong>
            <small>${esc(state.lang === "hi" ? el.hi : el.name)}</small>
          </button>
        `;
      }).join("");
    } else {
      const selectedSet = new Set(state.labItems.filter(i => i.kind === "compound").map(i => i.id));
      const list = PT.COMPOUNDS.filter(c =>
        !q || c.id.toLowerCase().includes(q) || c.formula.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.common.toLowerCase().includes(q) || c.hi.toLowerCase().includes(q)
      );
      grid.className = "picker-grid compounds-picker";
      grid.innerHTML = list.map(c => {
        const active = selectedSet.has(c.id) ? "selected" : "";
        return `
          <button type="button" class="pick-comp-btn ${active}" data-pick-kind="compound" data-pick-id="${esc(c.id)}">
            <div class="pc-formula">${esc(c.formula)}</div>
            <div class="pc-info">
              <strong>${esc(c.common)}</strong>
              <small>${esc(state.lang === "hi" ? c.hi : c.name)}</small>
            </div>
          </button>
        `;
      }).join("");
    }
  }

  function renderLabConditions() {
    const inp = document.getElementById("labTempInput");
    if (document.activeElement !== inp) {
      inp.value = PT.convertFromKelvin(state.labTempK, state.tempUnit);
    }
    document.getElementById("labTempUnitLabel").textContent = state.tempUnit === "K" ? "K" : "°" + state.tempUnit;
    document.getElementById("labTempSlider").value = state.labTempK;
    document.getElementById("labRegimeBadge").textContent = getThermalRegime(state.labTempK);

    document.querySelectorAll("#labTempPresets .mini-chip").forEach(btn => {
      btn.classList.toggle("active", Math.abs(Number(btn.dataset.k) - state.labTempK) <= 15);
    });

    const envWrap = document.getElementById("labEnvPills");
    envWrap.innerHTML = PT.ENVIRONMENTS.map(e => {
      const act = state.labEnvs.includes(e.id) ? "active" : "";
      return `
        <button type="button" class="env-pill ${act}" data-env-id="${e.id}">
          <span>${e.icon}</span>
          <span>${esc(state.lang === "hi" ? e.hi : e.en)}</span>
        </button>
      `;
    }).join("");
  }

  function renderReactionCard(rxn, isActive) {
    const reqEnvLabels = (rxn.reqEnvs || []).map(id => {
      const obj = PT.ENVIRONMENTS.find(x => x.id === id);
      return obj ? `${obj.icon} ${state.lang === "hi" ? obj.hi.split(" (")[0] : obj.en.split(" (")[0]}` : id;
    }).join(" / ");

    const prodChips = (rxn.products || []).map(pid => {
      const c = PT.COMPOUND_BY_ID[pid];
      if (!c) return "";
      const cSt = PT.getCompoundStateAtTemp(c, state.labTempK);
      return `<span class="prod-chip state-chip-${cSt}">${esc(c.formula)} (${esc(c.common)} • ${esc(stateLabel(cSt))})</span>`;
    }).join("");

    const applyBtn = !isActive
      ? `<button type="button" class="action-pill primary small" data-apply-rxn="${esc(rxn.id)}">${esc(t("applyConditions"))}</button>`
      : "";

    const reasonBanner = !isActive
      ? `<div class="cond-mismatch-bar">
           <span>⚠️ ${esc(state.lang === "hi" ? rxn.eval.reasonHi : rxn.eval.reasonEn)}</span>
           ${applyBtn}
         </div>`
      : "";

    return `
      <article class="rxn-card ${isActive ? "rxn-active" : "rxn-inactive"}">
        <div class="rxn-head">
          <div class="rxn-badges">
            <span class="pill-badge ${isActive ? "badge-ok" : "badge-warn"}">${isActive ? esc(t("activeNow")) : esc(t("diffCond"))}</span>
            <span class="pill-badge">${esc(state.lang === "hi" ? rxn.typeHi : rxn.type)}</span>
            <span class="pill-badge ${rxn.isExo ? "badge-exo" : "badge-endo"}">${rxn.isExo ? "🔥" : "❄️"} ${esc(rxn.enthalpy)}</span>
          </div>
          <div class="rxn-cond-summary">
            🌡️ ${esc(PT.formatTemp(rxn.minT, state.tempUnit))} – ${esc(PT.formatTemp(rxn.maxT, state.tempUnit))} &nbsp;|&nbsp; ${reqEnvLabels}
          </div>
        </div>

        <div class="rxn-equation">${esc(rxn.equation)}</div>
        ${reasonBanner}

        <div class="rxn-details-grid">
          <div class="rxn-detail-box">
            <strong>👁️ ${esc(t("visualObs"))}:</strong>
            <p>${esc(state.lang === "hi" ? rxn.visualHi : rxn.visual)}</p>
          </div>
          <div class="rxn-detail-box">
            <strong>🎯 ${esc(t("purposeOfUse"))}:</strong>
            <p>${esc(state.lang === "hi" ? rxn.purposeHi : rxn.purpose)}</p>
          </div>
        </div>

        ${prodChips ? `<div class="rxn-products-row">${prodChips}</div>` : ""}
      </article>
    `;
  }

  function renderCompoundDetailCard(c) {
    const isAct = c.eval.active;
    const st = c.stateAtTemp;
    const envTags = (c.conditions.env || []).map(id => {
      const obj = PT.ENVIRONMENTS.find(x => x.id === id);
      return obj ? `${obj.icon} ${state.lang === "hi" ? obj.hi.split(" (")[0] : obj.en.split(" (")[0]}` : id;
    }).join(", ");

    const canUseAsReactant = !c.isPredicted && PT.COMPOUND_BY_ID[c.id];
    const alreadyInChamber = state.labItems.some(i => i.kind === "compound" && i.id === c.id);

    return `
      <article class="comp-card ${isAct ? "comp-active" : "comp-inactive"}">
        <div class="cc-header">
          <div class="cc-title-block">
            <div class="cc-formula-row">
              <span class="cc-formula">${esc(c.formula)}</span>
              <span class="cc-common">${esc(c.common)}</span>
            </div>
            <div class="cc-fullname">${esc(c.name)} <span class="hi-sub">(${esc(c.hi)})</span></div>
          </div>
          <div class="cc-status-col">
            <span class="pill-badge small ${isAct ? "badge-ok" : "badge-warn"}">${isAct ? esc(t("activeNow")) : esc(t("diffCond"))}</span>
            <span class="pill-badge small state-chip-${st}">${stateEmoji(st)} ${esc(stateLabel(st))}</span>
            <span class="pill-badge small muted">${c.isPredicted ? esc(t("predictedBadge")) : esc(t("curatedBadge"))}</span>
          </div>
        </div>

        <div class="cc-eq-strip">
          <span class="cc-eq-label">${esc(t("formationEq"))}:</span>
          <code>${esc(c.formationEq)}</code>
        </div>

        <div class="cc-meta-grid">
          <div><span>${esc(t("molarMass"))}</span><strong>${c.molarMass} g/mol</strong></div>
          <div><span>${esc(t("bondType"))}</span><strong>${esc(c.bond)}</strong></div>
          <div><span>${esc(t("geometry"))}</span><strong>${esc(c.geometry)}</strong></div>
          <div><span>${esc(t("acidBase"))}</span><strong>${esc(c.ph)}</strong></div>
          <div><span>${esc(t("meltingPoint"))} / ${esc(t("boilingPoint"))}</span><strong>${esc(PT.formatTemp(c.mp, state.tempUnit))} / ${esc(PT.formatTemp(c.bp, state.tempUnit))}</strong></div>
          <div><span>${esc(t("condRequired"))}</span><strong>${esc(PT.formatTemp(c.conditions.minT, state.tempUnit))}–${esc(PT.formatTemp(c.conditions.maxT, state.tempUnit))} • ${envTags}</strong></div>
        </div>

        <div class="cc-cond-note">
          <span>⚙️ ${esc(c.conditions.note)}</span>
          ${!isAct ? `<button type="button" class="text-btn accent" data-apply-comp-cond="${esc(c.id)}" data-min-t="${c.conditions.minT}" data-max-t="${c.conditions.maxT}" data-env="${esc((c.conditions.env || [])[0] || "air")}">${esc(t("applyConditions"))}</button>` : ""}
        </div>

        <div class="cc-uses-box">
          <strong>🎯 ${esc(t("purposeOfUse"))}:</strong> ${esc(c.uses)}
        </div>

        <div class="cc-footer">
          <span class="cc-safety">🛡️ ${esc(c.safety)}</span>
          ${canUseAsReactant ? `
            <button type="button" class="action-pill small ${alreadyInChamber ? "added" : ""}" data-add-comp-reactant="${esc(c.id)}">
              ${alreadyInChamber ? "✓ In Chamber" : "+ Use as Reactant"}
            </button>
          ` : ""}
        </div>
      </article>
    `;
  }

  function renderLabResults() {
    const area = document.getElementById("labResultsArea");
    if (state.labItems.length === 0) {
      area.innerHTML = `
        <div class="glass-card empty-lab-hero">
          <div style="font-size:2.4rem;margin-bottom:8px">⚗️</div>
          <h3>${esc(t("chamberEmpty"))}</h3>
          <p class="muted-small" style="max-width:560px;margin:8px auto 0">
            ${state.lang === "hi"
              ? "उदाहरण: सोडियम (Na) + ऑक्सीजन (O) + हाइड्रोजन (H) चुनें और देखें कि NaOH, Na₂O, Na₂O₂, NaH, H₂O और H₂O₂ किन तापमान व परिस्थितियों में बनते हैं!"
              : "Try selecting Na + O + H to see NaOH, Na₂O, Na₂O₂, NaH, H₂O & H₂O₂ — or pick NaOH + HCl, Fe + O, or Cl + NaOH and slide the temperature!"}
          </p>
        </div>
      `;
      return;
    }

    const res = PT.analyzeLabSelection(state.labItems, state.labTempK, state.labEnvs);

    // Summary stats bar
    const poolChips = res.elementPool.map(sym => `<span class="mini-el-pill">${sym}</span>`).join("");
    let html = `
      <div class="lab-summary-bar glass-card">
        <div class="ls-stat">
          <span class="muted-small">${state.lang === "hi" ? "शामिल तत्व (Elements Pool)" : "Elements Present"}</span>
          <div class="ls-pool">${poolChips}</div>
        </div>
        <div class="ls-stat">
          <span class="muted-small">${state.lang === "hi" ? "सक्रिय अभिक्रियाएँ" : "Active Reactions"}</span>
          <strong class="stat-num green">${res.activeReactions.length}</strong>
        </div>
        <div class="ls-stat">
          <span class="muted-small">${state.lang === "hi" ? "अन्य परिस्थिति अभिक्रियाएँ" : "Other Temp/Env Reactions"}</span>
          <strong class="stat-num amber">${res.otherConditionReactions.length}</strong>
        </div>
        <div class="ls-stat">
          <span class="muted-small">${esc(t("possibleCount"))}</span>
          <strong class="stat-num cyan">${res.totalFormableCount}</strong>
        </div>
      </div>
    `;

    // Analysis Notes (noble gas inertness, alloys, etc.)
    if (res.analysisNotes.length > 0) {
      html += res.analysisNotes.map(n => `
        <div class="insight-banner">
          💡 ${esc(state.lang === "hi" ? n.hi : n.en)}
        </div>
      `).join("");
    }

    // Active Reactions Section
    html += `<div class="lab-section-block">
      <h3 class="lab-sec-title">⚡ ${esc(t("activeReactionsTitle"))} <span class="count-pill">${res.activeReactions.length}</span></h3>
      ${res.activeReactions.length > 0
        ? `<div class="rxn-list">${res.activeReactions.map(r => renderReactionCard(r, true)).join("")}</div>`
        : `<div class="empty-box subtle">${esc(t("noActiveRxn"))}</div>`}
    </div>`;

    // Other-Condition Reactions Section
    if (res.otherConditionReactions.length > 0) {
      html += `<div class="lab-section-block">
        <h3 class="lab-sec-title">🌡️ ${esc(t("otherReactionsTitle"))} <span class="count-pill warn">${res.otherConditionReactions.length}</span></h3>
        <div class="rxn-list">${res.otherConditionReactions.map(r => renderReactionCard(r, false)).join("")}</div>
      </div>`;
    }

    // Exact Compounds Combining ALL Selected Elements
    if (res.exactCompounds.length > 0) {
      html += `<div class="lab-section-block">
        <h3 class="lab-sec-title">🧬 ${esc(t("exactCompoundsTitle"))} <span class="count-pill cyan">${res.exactCompounds.length}</span></h3>
        <div class="compounds-list">${res.exactCompounds.map(c => renderCompoundDetailCard(c)).join("")}</div>
      </div>`;
    }

    // Partial / Binary Subset Compounds
    if (res.partialCompounds.length > 0) {
      html += `<div class="lab-section-block">
        <h3 class="lab-sec-title">🔬 ${esc(t("partialCompoundsTitle"))} <span class="count-pill">${res.partialCompounds.length}</span></h3>
        <div class="compounds-list">${res.partialCompounds.map(c => renderCompoundDetailCard(c)).join("")}</div>
      </div>`;
    }

    area.innerHTML = html;

    // Bind "Apply Conditions" buttons on inactive reactions
    area.querySelectorAll("[data-apply-rxn]").forEach(btn => {
      btn.addEventListener("click", () => {
        const rxn = [...res.activeReactions, ...res.otherConditionReactions].find(r => r.id === btn.dataset.applyRxn);
        if (!rxn) return;
        const targetT = Math.round(((rxn.minT || 298) + Math.min(rxn.maxT || 1000, (rxn.minT || 298) + 250)) / 2);
        state.labTempK = Math.max(0, Math.min(3500, targetT));
        if (rxn.reqEnvs && rxn.reqEnvs.length > 0) {
          rxn.reqEnvs.forEach(e => {
            if (!state.labEnvs.includes(e)) state.labEnvs.push(e);
          });
        }
        renderLabConditions();
        renderLabResults();
      });
    });

    // Bind "Apply Conditions" on compounds
    area.querySelectorAll("[data-apply-comp-cond]").forEach(btn => {
      btn.addEventListener("click", () => {
        const minT = Number(btn.dataset.minT) || 298;
        const maxT = Number(btn.dataset.maxT) || 600;
        const env = btn.dataset.env;
        state.labTempK = Math.max(0, Math.min(3500, Math.round((minT + Math.min(maxT, minT + 200)) / 2)));
        if (env && !state.labEnvs.includes(env)) state.labEnvs.push(env);
        renderLabConditions();
        renderLabResults();
      });
    });

    // Bind "Use as Reactant" on formed compounds
    area.querySelectorAll("[data-add-comp-reactant]").forEach(btn => {
      btn.addEventListener("click", () => {
        toggleLabItem("compound", btn.dataset.addCompReactant);
      });
    });
  }

  function renderLabAll() {
    renderLabPresets();
    renderLabChamber();
    renderLabPicker();
    renderLabConditions();
    renderLabResults();
    updateLabBadge();
  }

  // ==================== VIEW 3: COMPARE ELEMENTS ====================
  function renderCompareView() {
    const sel = document.getElementById("compareSelect");
    sel.innerHTML = `<option value="">+ ${esc(t("addComparePlaceholder"))}</option>` +
      PT.ELEMENTS.map(el => `<option value="${el.sym}">${el.z}. ${el.sym} — ${esc(state.lang === "hi" ? el.hi : el.name)}</option>`).join("");

    const grid = document.getElementById("compareGrid");
    if (state.compareList.length === 0) {
      grid.innerHTML = `<div class="glass-card empty-box">${esc(t("compareDesc"))}</div>`;
      return;
    }

    const els = state.compareList.map(sym => PT.ELEMENT_BY_SYM[sym]).filter(Boolean);
    const maxMass = Math.max(...els.map(e => e.mass || 1));
    const maxMp = Math.max(...els.map(e => e.mp || 100), 100);
    const maxBp = Math.max(...els.map(e => e.bp || 100), 100);
    const maxEn = 4.0;
    const maxIe = Math.max(...els.map(e => e.ie || 500), 500);
    const maxRad = Math.max(...els.map(e => e.rad || 100), 100);

    grid.innerHTML = els.map(el => {
      const cat = PT.CATEGORIES[el.cat];
      const st = PT.getElementStateAtTemp(el, state.tempK);
      const prof = PT.ELEMENT_PROFILES[el.sym] || {};

      const bar = (label, valStr, pct) => `
        <div class="cmp-metric">
          <div class="cmp-m-head"><span>${esc(label)}</span><strong>${esc(valStr)}</strong></div>
          <div class="cmp-bar-bg"><div class="cmp-bar-fill" style="width:${Math.min(100, Math.max(2, pct || 0))}%;background:${cat.color}"></div></div>
        </div>
      `;

      return `
        <div class="compare-card glass-card" style="--cat-color:${cat.color}">
          <div class="cmp-top">
            <div class="cmp-badge" style="background:${cat.color}">
              <small>#${el.z}</small>
              <strong>${el.sym}</strong>
            </div>
            <div class="cmp-titles">
              <h3>${esc(el.name)}</h3>
              <span class="hi-sub">${esc(el.hi)}</span>
              <span class="pill-badge small state-chip-${st}" style="margin-top:4px;display:inline-flex">${stateEmoji(st)} ${esc(stateLabel(st))} @ ${esc(PT.formatTemp(state.tempK, state.tempUnit))}</span>
            </div>
            <button class="icon-btn small" data-rm-compare="${el.sym}" title="Remove">✕</button>
          </div>

          <div class="cmp-metrics">
            ${bar(t("atomicMass"), el.mass + " u", (el.mass / maxMass) * 100)}
            ${bar(t("meltingPoint"), PT.formatTemp(el.mp, state.tempUnit), el.mp ? (el.mp / maxMp) * 100 : 0)}
            ${bar(t("boilingPoint"), PT.formatTemp(el.bp, state.tempUnit), el.bp ? (el.bp / maxBp) * 100 : 0)}
            ${bar(t("electronegativity"), el.en != null ? String(el.en) : "—", el.en ? (el.en / maxEn) * 100 : 0)}
            ${bar(t("ionizationEnergy"), el.ie ? el.ie + " kJ/mol" : "—", el.ie ? (el.ie / maxIe) * 100 : 0)}
            ${bar(t("atomicRadius"), el.rad ? el.rad + " pm" : "—", el.rad ? (el.rad / maxRad) * 100 : 0)}
          </div>

          <div class="cmp-extra">
            <div><strong>${esc(t("electronConfig"))}:</strong> <code>${esc(el.cfg)}</code></div>
            <div><strong>${esc(t("oxidationStates"))}:</strong> ${(el.ox || []).join(", ")}</div>
            <div><strong>${esc(t("discoveredBy"))}:</strong> ${esc(el.disc)} (${esc(el.year)})</div>
            <div class="cmp-use"><strong>${esc(t("purposeOfUse"))}:</strong> ${esc((prof.uses || [])[0] || "")}</div>
          </div>

          <div class="cmp-actions">
            <button class="text-btn accent" data-open-el="${el.z}">Full Details →</button>
            <button class="text-btn" data-cmp-add-lab="${el.sym}">+ Lab</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==================== GLOBAL SEARCH ====================
  function handleGlobalSearch(query) {
    const dd = document.getElementById("searchDropdown");
    const q = query.trim().toLowerCase();
    if (!q) {
      dd.classList.add("hidden");
      return;
    }

    const elMatches = PT.ELEMENTS.filter(el =>
      el.sym.toLowerCase() === q ||
      String(el.z) === q ||
      el.name.toLowerCase().includes(q) ||
      el.hi.toLowerCase().includes(q)
    ).slice(0, 6);

    const compMatches = PT.COMPOUNDS.filter(c =>
      c.id.toLowerCase().includes(q) ||
      c.formula.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.common.toLowerCase().includes(q) ||
      c.hi.toLowerCase().includes(q)
    ).slice(0, 6);

    if (elMatches.length === 0 && compMatches.length === 0) {
      dd.innerHTML = `<div class="sd-empty">No matching element or compound</div>`;
      dd.classList.remove("hidden");
      return;
    }

    let html = "";
    if (elMatches.length > 0) {
      html += `<div class="sd-group-lbl">Elements</div>`;
      html += elMatches.map(el => `
        <button type="button" class="sd-item" data-sd-el="${el.z}">
          <span class="sd-sym" style="background:${PT.CATEGORIES[el.cat].color}">${el.sym}</span>
          <span class="sd-name"><strong>${esc(el.name)}</strong> <small>(${esc(el.hi)}) • #${el.z}</small></span>
        </button>
      `).join("");
    }
    if (compMatches.length > 0) {
      html += `<div class="sd-group-lbl">Compounds (Open in Reaction Lab)</div>`;
      html += compMatches.map(c => `
        <button type="button" class="sd-item" data-sd-comp="${esc(c.id)}">
          <span class="sd-sym comp">${esc(c.formula)}</span>
          <span class="sd-name"><strong>${esc(c.common)}</strong> <small>${esc(c.name)} • ${esc(c.hi)}</small></span>
        </button>
      `).join("");
    }

    dd.innerHTML = html;
    dd.classList.remove("hidden");
  }

  // ==================== VIEW SWITCHING ====================
  function switchView(viewName) {
    state.view = viewName;
    closeAllDropdowns();
    document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
    updateViewDropdownLabel();

    if (viewName === "table") {
      document.getElementById("viewTable").classList.add("active");
      updateTableVisuals();
    } else if (viewName === "lab") {
      document.getElementById("viewLab").classList.add("active");
      renderLabAll();
    } else if (viewName === "compare") {
      document.getElementById("viewCompare").classList.add("active");
      renderCompareView();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (PT.firebase && PT.firebase.trackEvent) {
      PT.firebase.trackEvent("switch_view", { view: viewName });
    }
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // View Switcher Dropdown
    document.getElementById("viewDropdownBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown("viewDropdownMenu");
    });
    document.getElementById("viewDropdownMenu").addEventListener("click", (e) => {
      const opt = e.target.closest("[data-view]");
      if (!opt) return;
      switchView(opt.dataset.view);
    });
    document.getElementById("brandHome").addEventListener("click", () => switchView("table"));

    // Presets Dropdown
    document.getElementById("presetDropdownBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown("presetDropdownMenu");
    });
    document.getElementById("presetDropdownMenu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset-k]");
      if (!btn) return;
      state.tempK = Number(btn.dataset.presetK);
      closeAllDropdowns();
      updateTableVisuals();
    });

    // States Dropdown
    document.getElementById("stateDropdownBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown("stateDropdownMenu");
    });
    document.getElementById("stateDropdownMenu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-state-filter]");
      if (!btn) return;
      const st = btn.dataset.stateFilter || null;
      state.stateFilter = state.stateFilter === st ? null : st;
      closeAllDropdowns();
      updateTableVisuals();
    });

    // Language toggle
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
        updateStaticTranslations();
        renderTempPresets();
        renderCategoryBar();
        updateTableVisuals();
        if (state.modalZ != null) renderElementModal();
        if (state.view === "lab") renderLabAll();
        if (state.view === "compare") renderCompareView();
      });
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      document.getElementById("themeToggle").textContent = state.theme === "dark" ? "🌙" : "☀️";
      if (state.modalZ != null && state.modalTab === "molecular") renderElementModal();
    });

    // Global Search + Outside Click dismiss for dropdowns
    const gs = document.getElementById("globalSearch");
    const dd = document.getElementById("searchDropdown");
    gs.addEventListener("input", () => handleGlobalSearch(gs.value));
    gs.addEventListener("focus", () => { closeAllDropdowns(); if (gs.value.trim()) handleGlobalSearch(gs.value); });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) dd.classList.add("hidden");
      if (!e.target.closest(".dropdown-wrap")) closeAllDropdowns();
    });
    dd.addEventListener("click", (e) => {
      const elBtn = e.target.closest("[data-sd-el]");
      const cBtn = e.target.closest("[data-sd-comp]");
      if (elBtn) {
        dd.classList.add("hidden");
        gs.value = "";
        openElementModal(Number(elBtn.dataset.sdEl));
      } else if (cBtn) {
        dd.classList.add("hidden");
        gs.value = "";
        const cid = cBtn.dataset.sdComp;
        if (!state.labItems.some(i => i.kind === "compound" && i.id === cid)) {
          state.labItems = [{ kind: "compound", id: cid }];
        }
        switchView("lab");
      }
    });

    // Main Temperature Slider & Numeric Input & Units
    document.getElementById("tempSlider").addEventListener("input", (e) => {
      state.tempK = PT.sliderToTempK(e.target.value);
      updateTableVisuals();
    });

    document.getElementById("tempNumberInput").addEventListener("input", (e) => {
      const v = parseFloat(e.target.value);
      if (isNaN(v)) return;
      state.tempK = Math.max(0, Math.min(6000, Math.round(PT.convertToKelvin(v, state.tempUnit))));
      updateTableVisuals();
    });

    document.querySelectorAll(".unit-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.tempUnit = btn.dataset.unit;
        document.querySelectorAll(".unit-btn").forEach(b => b.classList.toggle("active", b.dataset.unit === state.tempUnit));
        renderTempPresets();
        updateTableVisuals();
        if (state.modalZ != null) renderElementModal();
        if (state.view === "lab") { renderLabConditions(); renderLabResults(); }
        if (state.view === "compare") renderCompareView();
      });
    });

    // Color Mode Toggle
    document.querySelectorAll("[data-color-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.colorMode = btn.dataset.colorMode;
        document.querySelectorAll("[data-color-mode]").forEach(b => b.classList.toggle("active", b.dataset.colorMode === state.colorMode));
        updateTableVisuals();
      });
    });

    // Category Dropdown Filter (in Top Header)
    document.getElementById("categoryDropdownBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown("categoryDropdownMenu");
    });
    document.getElementById("categoryDropdownMenu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      const cat = btn.dataset.cat || null;
      state.categoryFilter = state.categoryFilter === cat ? null : cat;
      closeAllDropdowns();
      if (state.view !== "table") switchView("table");
      renderCategoryBar();
      updateTableVisuals();
    });

    // Modal Controls
    document.getElementById("btnCloseModal").addEventListener("click", closeElementModal);
    document.getElementById("elementModalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "elementModalBackdrop") closeElementModal();
    });
    document.getElementById("btnPrevEl").addEventListener("click", () => {
      if (state.modalZ != null) openElementModal(state.modalZ > 1 ? state.modalZ - 1 : 118);
    });
    document.getElementById("btnNextEl").addEventListener("click", () => {
      if (state.modalZ != null) openElementModal(state.modalZ < 118 ? state.modalZ + 1 : 1);
    });
    document.getElementById("modalTabs").addEventListener("click", (e) => {
      const tab = e.target.closest(".modal-tab");
      if (!tab) return;
      state.modalTab = tab.dataset.mtab;
      renderElementModal();
    });
    document.getElementById("modalAddLabBtn").addEventListener("click", () => {
      const el = PT.ELEMENT_BY_Z[state.modalZ];
      if (!el) return;
      toggleLabItem("element", el.sym);
      renderElementModal();
      updateTableVisuals();
    });
    document.getElementById("modalCompareBtn").addEventListener("click", () => {
      const el = PT.ELEMENT_BY_Z[state.modalZ];
      if (!el) return;
      const idx = state.compareList.indexOf(el.sym);
      if (idx >= 0) state.compareList.splice(idx, 1);
      else {
        if (state.compareList.length >= 4) state.compareList.shift();
        state.compareList.push(el.sym);
      }
      renderElementModal();
    });

    // Keyboard shortcuts for Modal & Dropdowns
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllDropdowns();
      if (state.modalZ == null) return;
      if (e.key === "Escape") closeElementModal();
      if (e.key === "ArrowLeft") openElementModal(state.modalZ > 1 ? state.modalZ - 1 : 118);
      if (e.key === "ArrowRight") openElementModal(state.modalZ < 118 ? state.modalZ + 1 : 1);
    });

    // Reaction Lab Events
    document.getElementById("labPresetsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lab-preset]");
      if (!btn) return;
      const preset = PT.LAB_PRESETS[Number(btn.dataset.labPreset)];
      if (!preset) return;
      state.labItems = preset.items.map(i => ({ ...i }));
      state.labTempK = preset.tempK;
      state.labEnvs = [...preset.envs];
      renderLabAll();
    });

    document.getElementById("btnClearChamber").addEventListener("click", () => {
      state.labItems = [];
      renderLabAll();
    });

    document.getElementById("chamberChips").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-rm-id]");
      if (!rm) return;
      toggleLabItem(rm.dataset.rmKind, rm.dataset.rmId);
    });

    document.querySelectorAll(".picker-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        state.labPickerTab = tab.dataset.picker;
        renderLabPicker();
      });
    });

    document.getElementById("pickerSearch").addEventListener("input", (e) => {
      state.labPickerQuery = e.target.value;
      renderLabPicker();
    });

    document.getElementById("pickerGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick-id]");
      if (!btn) return;
      toggleLabItem(btn.dataset.pickKind, btn.dataset.pickId);
    });

    document.getElementById("labTempSlider").addEventListener("input", (e) => {
      state.labTempK = Number(e.target.value);
      renderLabConditions();
      renderLabResults();
    });

    document.getElementById("labTempInput").addEventListener("input", (e) => {
      const v = parseFloat(e.target.value);
      if (isNaN(v)) return;
      state.labTempK = Math.max(0, Math.min(3500, Math.round(PT.convertToKelvin(v, state.tempUnit))));
      renderLabConditions();
      renderLabResults();
    });

    document.getElementById("labTempPresets").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-k]");
      if (!btn) return;
      state.labTempK = Number(btn.dataset.k);
      renderLabConditions();
      renderLabResults();
    });

    document.getElementById("labEnvPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-env-id]");
      if (!btn) return;
      const eid = btn.dataset.envId;
      const idx = state.labEnvs.indexOf(eid);
      if (idx >= 0) {
        if (state.labEnvs.length > 1) state.labEnvs.splice(idx, 1);
      } else {
        state.labEnvs.push(eid);
      }
      renderLabConditions();
      renderLabResults();
    });

    // Compare View Events
    document.getElementById("compareSelect").addEventListener("change", (e) => {
      const sym = e.target.value;
      if (!sym) return;
      if (!state.compareList.includes(sym)) {
        if (state.compareList.length >= 4) state.compareList.shift();
        state.compareList.push(sym);
      }
      renderCompareView();
    });
    document.getElementById("btnClearCompare").addEventListener("click", () => {
      state.compareList = [];
      renderCompareView();
    });
    document.getElementById("compareGrid").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-rm-compare]");
      const op = e.target.closest("[data-open-el]");
      const al = e.target.closest("[data-cmp-add-lab]");
      if (rm) {
        state.compareList = state.compareList.filter(s => s !== rm.dataset.rmCompare);
        renderCompareView();
      } else if (op) {
        openElementModal(Number(op.dataset.openEl));
      } else if (al) {
        toggleLabItem("element", al.dataset.cmpAddLab);
        switchView("lab");
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    updateStaticTranslations();
    renderTempPresets();
    renderCategoryBar();
    buildPeriodicTableGrid();
    updateLabBadge();
    bindEvents();
  }

  // Expose Lab snapshot hooks for Firebase Account Saved Experiments
  PT.getLabSnapshot = function () {
    return {
      items: state.labItems.map(i => ({ ...i })),
      tempK: state.labTempK,
      envs: [...state.labEnvs]
    };
  };

  PT.loadLabSnapshot = function (snap) {
    if (!snap) return;
    if (Array.isArray(snap.items)) state.labItems = snap.items.map(i => ({ ...i }));
    if (typeof snap.tempK === "number") state.labTempK = snap.tempK;
    if (Array.isArray(snap.envs) && snap.envs.length > 0) state.labEnvs = [...snap.envs];
    switchView("lab");
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
