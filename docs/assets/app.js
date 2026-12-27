const DESKTOP_MQ = window.matchMedia("(min-width: 1180px)");
const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const DAY_SHORT = {
  Sunday: "Sun",
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
};
const SOCIAL_LABELS = {
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X",
  tiktok: "TikTok",
  threads: "Threads",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
};
const INITIAL_BATCH = 50;
const BATCH_STEP = 50;

const CANONICAL_LANG_PATTERNS = [
  [/\bbahasa indonesia\b|\bindonesian\b/i, "Bahasa Indonesia"],
  [/\bfilipino\b|\btagalog\b/i, "Filipino"],
  [/\bmandarin\b|\bchinese\b/i, "Mandarin"],
  [/\bcantonese\b/i, "Cantonese"],
  [/\bmalayalam\b/i, "Malayalam"],
  [/\benglish\b/i, "English"],
  [/\bburmese\b/i, "Burmese"],
  [/\bsinhala\b/i, "Sinhala"],
  [/\bspanish\b/i, "Spanish"],
  [/\btamil\b/i, "Tamil"],
  [/\blatin\b/i, "Latin"],
];

const COUNTRY_UI_META = {
  ph: {
    name: "Philippines",
    primaryLabel: "CBCP",
    primaryUrl: "https://cbcp.ph/jurisdictions/",
    regionLabel: "Metro Manila",
    tryChips: ["Quiapo", "Makati", "St. Jude", "Tagalog"],
  },
  sg: {
    name: "Singapore",
    primaryLabel: "Catholic.sg",
    primaryUrl: "https://www.catholic.sg/dir/parishes/parish/",
    regionLabel: "Singapore",
    tryChips: ["Novena", "Cathedral", "Mandarin", "Tamil"],
  },
  us: {
    name: "United States",
    primaryLabel: "USCCB",
    primaryUrl: "https://www.usccb.org/",
    regionLabel: "United States",
    tryChips: ["New York", "Chicago", "Los Angeles", "Boston"],
  },
  id: {
    name: "Indonesia",
    primaryLabel: "KWI",
    primaryUrl: "https://gcatholic.org/dioceses/country/ID.htm",
    regionLabel: "Indonesia",
    tryChips: ["Jakarta", "Bandung", "Surabaya", "Semarang"],
  },
  my: {
    name: "Malaysia",
    primaryLabel: "CBCMSB",
    primaryUrl: "https://gcatholic.org/dioceses/country/MY.htm",
    regionLabel: "Malaysia",
    tryChips: ["Kuala Lumpur", "Penang", "Kuching", "Melaka"],
  },
  vn: {
    name: "Vietnam",
    primaryLabel: "CBCV",
    primaryUrl: "https://gcatholic.org/dioceses/country/VN.htm",
    regionLabel: "Vietnam",
    tryChips: ["Hanoi", "Hue", "Saigon", "Da Nang"],
  },
  th: {
    name: "Thailand",
    primaryLabel: "CBCT",
    primaryUrl: "https://gcatholic.org/dioceses/country/TH.htm",
    regionLabel: "Thailand",
    tryChips: ["Bangkok", "Chiang Mai", "Thare", "Chanthaburi"],
  },
  jp: {
    name: "Japan",
    primaryLabel: "CBCJ",
    primaryUrl: "https://gcatholic.org/dioceses/country/JP.htm",
    regionLabel: "Japan",
    tryChips: ["Tokyo", "Nagasaki", "Osaka", "Kyoto"],
  },
  kr: {
    name: "South Korea",
    primaryLabel: "CBCK",
    primaryUrl: "https://gcatholic.org/dioceses/country/KR.htm",
    regionLabel: "South Korea",
    tryChips: ["Seoul", "Busan", "Daegu", "Gwangju"],
  },
  au: {
    name: "Australia",
    primaryLabel: "ACBC",
    primaryUrl: "https://gcatholic.org/dioceses/country/AU.htm",
    regionLabel: "Australia",
    tryChips: ["Sydney", "Melbourne", "Brisbane", "Perth"],
  },
  nz: {
    name: "New Zealand",
    primaryLabel: "NZCBC",
    primaryUrl: "https://gcatholic.org/dioceses/country/NZ.htm",
    regionLabel: "New Zealand",
    tryChips: ["Auckland", "Wellington", "Christchurch", "Dunedin"],
  },
};

const ICON_SVG = {
  website:
    '<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">' +
    '<circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" ' +
    'stroke-width="1.6"/><path d="M2 9h14M9 2c2.2 2.3 2.2 11.7 0 14' +
    'M9 2c-2.2 2.3-2.2 11.7 0 14" fill="none" stroke="currentColor" ' +
    'stroke-width="1.4"/></svg>',
  facebook:
    '<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">' +
    '<path d="M11 3.5h2V1h-2.4C8.4 1 7.2 2.4 7.2 4.6V6.5H5v2.6h2.2V17' +
    'h2.7V9.1h2.4l.4-2.6H9.9V4.8c0-.8.3-1.3 1.1-1.3z" ' +
    'fill="currentColor"/></svg>',
  instagram:
    '<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">' +
    '<rect x="2.5" y="2.5" width="13" height="13" rx="3.5" fill="none" ' +
    'stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="9" r="3" ' +
    'fill="none" stroke="currentColor" stroke-width="1.5"/>' +
    '<circle cx="12.7" cy="5.3" r=".9" fill="currentColor"/></svg>',
  directions:
    '<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">' +
    '<path d="M9 16.5s5.5-5 5.5-9a5.5 5.5 0 00-11 0c0 4 5.5 9 5.5 9z" ' +
    'fill="none" stroke="currentColor" stroke-width="1.6"/>' +
    '<circle cx="9" cy="7.5" r="2" fill="currentColor"/></svg>',
};

const state = {
  countries: [],
  activeIso: "ph",
  timezone: "Asia/Manila",
  todayName: "Tuesday",
  parishes: [],
  parishByKey: new Map(),
  jurisdictions: [],
  jurBySlug: new Map(),
  cityMap: new Map(),
  view: "churches", // churches | dioceses | parish-websites | city
  query: "",
  dioceseSlug: null,
  citySlug: null,
  selectedKey: null,
  detailDay: null,
  detailLang: "All",
  filtered: [],
  renderedCount: 0,
  lastTriggerEl: null,
  indexCache: new Map(),
};

const el = {};

function slugify(s) {
  return String(s || "")
    .replace(/[\u2013\u2014]/g, "-")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function esc(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHttps(url) {
  if (typeof url !== "string") return null;
  const s = url.trim();
  if (!s.startsWith("https://")) return null;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" || !u.hostname.includes(".")) return null;
    return u.href;
  } catch {
    return null;
  }
}

function hostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getTodayName(tz) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      timeZone: tz,
    }).format(new Date());
  } catch {
    return WEEKDAYS[new Date().getDay()];
  }
}

function splitTopLevelCommas(str) {
  const parts = [];
  let buf = "";
  let depth = 0;
  for (const ch of String(str || "")) {
    if (ch === "(") {
      depth += 1;
      buf += ch;
    } else if (ch === ")") {
      depth = Math.max(0, depth - 1);
      buf += ch;
    } else if (ch === "," && depth === 0) {
      const item = buf.trim();
      if (item) parts.push(item);
      buf = "";
    } else {
      buf += ch;
    }
  }
  const tail = buf.trim();
  if (tail) parts.push(tail);
  return parts;
}

function extractLangsFromParens(raw) {
  const langs = [];
  const parens = String(raw || "").match(/\(([^)]+)\)/g) || [];
  for (const p of parens) {
    for (const [re, canonical] of CANONICAL_LANG_PATTERNS) {
      if (re.test(p) && !langs.includes(canonical)) {
        langs.push(canonical);
      }
    }
  }
  return langs;
}

function parseTimeToken(raw) {
  const m = raw.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
  if (!m) return null;
  let hh = Number(m[1]);
  const mm = Number(m[2]);
  const ap = m[3].toLowerCase();
  if (ap === "pm" && hh < 12) hh += 12;
  if (ap === "am" && hh === 12) hh = 0;
  const mins = hh * 60 + mm;
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  const display =
    `${String(h12).padStart(2, "0")}:${String(mm).padStart(2, "0")}${ap}`;
  let bucket = "am";
  if (mins >= 17 * 60) bucket = "eve";
  else if (mins >= 12 * 60) bucket = "pm";
  const langs = extractLangsFromParens(raw);
  return { mins, display, bucket, langs };
}

function parseSchedule(massLines) {
  const byDay = new Map();
  if (!Array.isArray(massLines) || massLines.length === 0) {
    return { hasAny: false, byDay, orderedDays: [] };
  }
  for (const line of massLines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const day = line.slice(0, idx).trim();
    const rest = line.slice(idx + 1);
    const list = byDay.get(day) || [];
    for (const part of splitTopLevelCommas(rest)) {
      const slot = parseTimeToken(part.trim());
      if (slot) list.push(slot);
    }
    if (list.length) byDay.set(day, list);
  }
  const order = [
    "Sunday",
    "Saturday",
    "Weekdays",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];
  const orderedDays = [...byDay.keys()].sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  return { hasAny: byDay.size > 0, byDay, orderedDays };
}

function mergeSlots(slotLists) {
  const seen = new Map();
  for (const list of slotLists) {
    if (!list) continue;
    for (const s of list) {
      const prev = seen.get(s.display);
      if (!prev) {
        seen.set(s.display, { ...s, langs: [...(s.langs || [])] });
      } else if (Array.isArray(s.langs) && s.langs.length) {
        for (const l of s.langs) {
          if (!prev.langs.includes(l)) prev.langs.push(l);
        }
      }
    }
  }
  return [...seen.values()].sort((a, b) => a.mins - b.mins);
}

function getSlotsForDay(sched, dayName) {
  if (!sched.hasAny) return [];
  const isWeekday =
    dayName !== "Sunday" && dayName !== "Saturday" && dayName !== "Weekdays";
  if (isWeekday) {
    return mergeSlots([
      sched.byDay.get("Daily"),
      sched.byDay.get("Weekdays"),
      sched.byDay.get(dayName),
    ]);
  }
  if (dayName === "Sunday" || dayName === "Saturday") {
    return mergeSlots([sched.byDay.get("Daily"), sched.byDay.get(dayName)]);
  }
  return mergeSlots([sched.byDay.get(dayName)]);
}

function parishKey(p) {
  return `${p.js}/${p.s}`;
}

function primaryName(p) {
  if (p.alt && p.n.endsWith(`(${p.alt})`)) {
    return p.n.slice(0, p.n.length - p.alt.length - 2).trim();
  }
  return p.n;
}

function prepareData(raw) {
  state.todayName = getTodayName(state.timezone);
  state.jurisdictions = (raw.j || []).map((j) => ({
    ...j,
    pc: j.pc || 0,
    vc: j.vc || 0,
    al: j.al || [],
    hay: [j.n, j.pn, j.pr || "", ...(j.al || [])].join(" ").toLowerCase(),
  }));
  state.jurBySlug = new Map(state.jurisdictions.map((j) => [j.s, j]));

  state.cityMap = new Map();
  state.parishes = (raw.p || []).map((p) => {
    const key = parishKey(p);
    const ms = p.ms || [];
    const ml = p.ml || [];
    const sched = parseSchedule(ms);
    const todaySlots = getSlotsForDay(sched, state.todayName);
    const citySlug = slugify(p.c || "");
    const item = {
      ...p,
      alt: p.alt || null,
      ms,
      ml,
      soc: p.soc || {},
      fs: p.fs || {},
      key,
      primary: primaryName(p),
      citySlug,
      sched,
      todaySlots,
      hasRich: ms.length > 0 || Boolean(p.w) || Boolean(p.ph) || Boolean(p.em),
      hay: [
        p.n,
        p.alt || "",
        p.c || "",
        p.a || "",
        p.jn || "",
        p.pn || "",
        p.vn || "",
        ml.join(" "),
        ml.includes("Filipino") ? "tagalog" : "",
        ml.includes("Mandarin") ? "chinese" : "",
        ml.includes("Bahasa Indonesia") ? "indonesian" : "",
      ]
        .join(" ")
        .toLowerCase(),
    };
    if (citySlug) {
      const bucket = state.cityMap.get(citySlug) || {
        name: p.c,
        slug: citySlug,
        parishes: [],
      };
      bucket.parishes.push(item);
      state.cityMap.set(citySlug, bucket);
    }
    return item;
  });
  state.parishByKey = new Map(state.parishes.map((p) => [p.key, p]));
}

function syncFromUrl() {
  const params = new URLSearchParams(location.search);
  state.query = params.get("q") || "";
  state.dioceseSlug = params.get("diocese") || null;
  state.citySlug = params.get("city") || null;
  const reqView = params.get("view");
  if (state.citySlug && state.cityMap.has(state.citySlug)) {
    state.view = "city";
  } else if (reqView === "dioceses" || reqView === "parish-websites") {
    state.view = reqView;
  } else if (reqView === "churches") {
    state.view = "churches";
  } else if (state.parishes.length === 0) {
    state.view = "dioceses";
  } else {
    state.view = "churches";
  }
  const chKey = params.get("church");
  state.selectedKey = chKey && state.parishByKey.has(chKey) ? chKey : null;
  if (el.qInput) el.qInput.value = state.query;
}

function pushUrl(replace = false) {
  const params = new URLSearchParams();
  if (state.activeIso && state.activeIso !== "ph") {
    params.set("country", state.activeIso);
  }
  if (state.view === "city" && state.citySlug) {
    params.set("city", state.citySlug);
  } else if (state.view === "dioceses" || state.view === "parish-websites") {
    params.set("view", state.view);
  }
  if (state.dioceseSlug && state.view === "churches") {
    params.set("diocese", state.dioceseSlug);
  }
  if (state.query.trim()) {
    params.set("q", state.query.trim());
  }
  if (state.selectedKey) {
    params.set("church", state.selectedKey);
  }
  const qs = params.toString();
  const nextUrl = qs ? `${location.pathname}?${qs}` : location.pathname;
  if (replace) {
    history.replaceState(null, "", nextUrl);
  } else {
    history.pushState(null, "", nextUrl);
  }
}

function updateCountryMenuState() {
  for (const btn of el.countryMenu.querySelectorAll("[data-iso]")) {
    btn.setAttribute(
      "aria-checked",
      String(btn.dataset.iso === state.activeIso)
    );
  }
}

function bindCountryMenu() {
  const items = state.countries
    .map((c) => {
      const isActive = c.status === "active";
      return `<button class="country-opt" role="menuitemradio" type="button"
        aria-checked="${c.iso2 === state.activeIso}"
        ${isActive ? `data-iso="${esc(c.iso2)}"` : "disabled"}>
        <span>${esc(c.name)}</span>
        ${isActive ? "" : '<span class="country-soon">Coming soon</span>'}
      </button>`;
    })
    .join("");
  el.countryMenu.innerHTML = items;
  el.countryBtn.addEventListener("click", () => {
    const open = el.countryBtn.getAttribute("aria-expanded") === "true";
    el.countryBtn.setAttribute("aria-expanded", String(!open));
    el.countryMenu.hidden = open;
  });
  el.countryMenu.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-iso]");
    if (!btn) return;
    const nextIso = btn.dataset.iso;
    el.countryBtn.setAttribute("aria-expanded", "false");
    el.countryMenu.hidden = true;
    if (nextIso && nextIso !== state.activeIso) {
      loadCountry(nextIso, { push: true }).catch((err) => console.error(err));
    }
  });
  document.addEventListener("click", (ev) => {
    if (
      !el.countryBtn.contains(ev.target) &&
      !el.countryMenu.contains(ev.target)
    ) {
      el.countryBtn.setAttribute("aria-expanded", "false");
      el.countryMenu.hidden = true;
    }
  });
}

function renderStatusHtml(p, { showTimesOnNextLine = true } = {}) {
  if (!p.sched.hasAny) {
    return (
      '<span class="status-unlisted">' +
      '<span class="dot"></span>Mass schedule not yet listed</span>'
    );
  }
  if (p.todaySlots.length === 0) {
    return (
      '<span class="status-no">' +
      '<span class="dot"></span>No Masses today</span>'
    );
  }
  const head = p.todaySlots.slice(0, 4).map((s) => s.display).join(" · ");
  const extra = p.todaySlots.length - 4;
  const moreHtml =
    extra > 0 ? ` <span class="status-more">+${extra} more</span>` : "";
  const timeCls = showTimesOnNextLine ? "status-times" : "tbl-times";
  return (
    '<span class="status-ok"><span class="dot"></span>Masses today</span>' +
    `<span class="${timeCls}">${esc(head)}${moreHtml}</span>`
  );
}

function renderRowHtml(p) {
  const isSel = DESKTOP_MQ.matches && state.selectedKey === p.key;
  const fullAddr = p.a || "";
  const city = p.c || "";
  let placePrefix = "";
  if (city && fullAddr) {
    const lowerAddr = fullAddr.toLowerCase();
    const lowerCity = city.toLowerCase();
    const ci = lowerAddr.indexOf(lowerCity);
    if (ci > 0) {
      const pre = fullAddr.slice(0, ci).trim().replace(/[,.\s]+$/, "");
      if (pre && pre.length <= 36) placePrefix = `${esc(pre)}, `;
    }
  }
  const cityLink = city
    ? `<a class="plink-meta city-link" href="?city=${esc(p.citySlug)}" ` +
      `data-city="${esc(p.citySlug)}">${esc(city)}</a>`
    : "";
  const vicDesk = p.vn ? `<span class="vic-desk"> · ${esc(p.vn)}</span>` : "";
  const altLine = p.alt
    ? `<span class="row-alt-inline">${esc(p.alt)}</span>`
    : "";
  const statusHtml = renderStatusHtml(p, { showTimesOnNextLine: true });

  return `<article class="row${isSel ? " selected" : ""}" data-key="${esc(p.key)}">
    <div class="row-main">
      <button class="row-trigger" type="button" data-open="${esc(p.key)}">
        <span class="row-name">${esc(p.primary)}</span>${altLine}
      </button>
      <div class="row-place">${placePrefix}${cityLink}${vicDesk}</div>
      <div class="mass-status">${statusHtml}</div>
    </div>
    <div class="row-status-col">${statusHtml}</div>
  </article>`;
}

function filterParishes() {
  const q = state.query.trim().toLowerCase();
  const terms = q ? q.split(/\s+/) : [];
  state.filtered = state.parishes.filter((p) => {
    if (state.dioceseSlug && p.js !== state.dioceseSlug) return false;
    for (const t of terms) {
      if (!p.hay.includes(t)) return false;
    }
    return true;
  });
}

function appendBatch() {
  const start = state.renderedCount;
  if (start >= state.filtered.length) return;
  const end = Math.min(start + BATCH_STEP, state.filtered.length);
  const frag = state.filtered.slice(start, end).map(renderRowHtml).join("");
  el.rowsContainer.insertAdjacentHTML("beforeend", frag);
  state.renderedCount = end;
}

function renderChurchesView() {
  filterParishes();
  const q = state.query.trim();
  const hasFilter = Boolean(q || state.dioceseSlug);
  el.heroMobile.hidden = hasFilter;
  el.heroDesktop.hidden = hasFilter;
  el.filterBar.hidden = !hasFilter;
  if (hasFilter) {
    const jur = state.dioceseSlug ? state.jurBySlug.get(state.dioceseSlug) : null;
    if (state.filtered.length === 0) {
      el.filterLabel.textContent = "No matches";
    } else if (jur) {
      el.filterLabel.textContent =
        `${state.filtered.length} churches · ${jur.n}`;
    } else {
      el.filterLabel.textContent = `${state.filtered.length} matches`;
    }
  }

  el.rowsContainer.innerHTML = "";
  state.renderedCount = 0;

  if (state.filtered.length === 0) {
    el.rowsContainer.hidden = true;
    el.emptyView.hidden = false;
    renderEmptyFallback(q);
  } else {
    el.rowsContainer.hidden = false;
    el.emptyView.hidden = true;
    const firstEnd = Math.min(INITIAL_BATCH, state.filtered.length);
    el.rowsContainer.innerHTML = state.filtered
      .slice(0, firstEnd)
      .map(renderRowHtml)
      .join("");
    state.renderedCount = firstEnd;
  }

  if (DESKTOP_MQ.matches) {
    if (
      !state.selectedKey ||
      !state.filtered.some((p) => p.key === state.selectedKey)
    ) {
      state.selectedKey = state.filtered[0] ? state.filtered[0].key : null;
    }
    syncSelectedRowClass();
    renderDetailInto(el.detailPane, state.selectedKey, false);
  }
}

function renderEmptyFallback(query) {
  const ql = query.toLowerCase();
  const jurMatches = ql
    ? state.jurisdictions.filter((j) => j.hay.includes(ql))
    : [];
  let cardsHtml = "";
  let body =
    "Check the spelling, or search by church name, city, diocese, or Mass language.";
  if (jurMatches.length > 0) {
    body =
      "These dioceses match your search. Their parish directories are not published here yet.";
    cardsHtml =
      '<div class="bb-cards">' +
      jurMatches
        .slice(0, 6)
        .map((j) => {
          const site = safeHttps(j.w);
          const gc = safeHttps(j.gc);
          const prelate = j.pr ? ` · ${esc(j.pr)}` : "";
          const webBtn = site
            ? `<a class="btn-ink" href="${esc(site)}" target="_blank" rel="noopener noreferrer">${esc(hostLabel(site))} ↗</a>`
            : "";
          const gcBtn = gc
            ? `<a class="btn-out" href="${esc(gc)}" target="_blank" rel="noopener noreferrer">GCatholic ↗</a>`
            : "";
          const provText =
            j.pn === "Immediately Subject to Holy See"
              ? j.pn
              : `Province of ${j.pn}`;
          return `<div class="bb-card">
            <h3>${esc(j.n)}</h3>
            <p>${esc(j.tl)} · ${esc(provText)}${prelate}</p>
            <p>Parish directory coming soon.</p>
            <div class="bb-acts">${webBtn}${gcBtn}</div>
          </div>`;
        })
        .join("") +
      "</div>";
  }
  const meta = COUNTRY_UI_META[state.activeIso] || COUNTRY_UI_META.ph;
  const tries = meta.tryChips
    .map(
      (t) =>
        `<button class="chip" type="button" data-try="${esc(t)}">${esc(t)}</button>`
    )
    .join("");
  const dioWord = state.jurisdictions.length === 1 ? "diocese" : "dioceses";
  el.emptyView.innerHTML = `
    <h2>No churches match “${esc(query)}” yet.</h2>
    <p>${body}</p>
    ${cardsHtml}
    <div class="bb-acts" style="margin-top:16px">
      <button class="btn-out" type="button" data-goto="dioceses">Browse all ${state.jurisdictions.length} ${dioWord}</button>
    </div>
    <p class="cap" style="margin-top:24px">Try searching</p>
    <div class="try-row">${tries}</div>
  `;
}

function buildActionButtons(p, isMobile) {
  const acts = [];
  const web = safeHttps(p.w);
  const fb = safeHttps(p.soc && p.soc.facebook);
  const ig = safeHttps(p.soc && p.soc.instagram);
  if (web) acts.push({ id: "website", label: "Website", href: web });
  if (fb) acts.push({ id: "facebook", label: "Facebook", href: fb });
  if (ig) acts.push({ id: "instagram", label: "Instagram", href: ig });
  if (typeof p.lat === "number" && typeof p.lng === "number") {
    acts.push({
      id: "directions",
      label: "Directions",
      href: `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`,
    });
  } else if (p.a || p.c) {
    const q = encodeURIComponent(`${p.n}, ${p.a || p.c}`);
    acts.push({
      id: "directions",
      label: "Directions",
      href: `https://www.google.com/maps/search/?api=1&query=${q}`,
    });
  }
  const colCls = `cols-${Math.max(1, Math.min(4, acts.length))}`;
  const btns = acts
    .map((a, i) => {
      const cls = i === 0 ? "act primary" : "act";
      const inner = isMobile
        ? `${ICON_SVG[a.id]}${esc(a.label)}`
        : `${esc(a.label)} ↗`;
      return `<a class="${cls}" href="${esc(a.href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
    })
    .join("");
  return `<div class="acts ${colCls}">${btns}</div>`;
}

function buildDayPills(p) {
  const days = [];
  const todaySlots = getSlotsForDay(p.sched, state.todayName);
  const short = DAY_SHORT[state.todayName] || state.todayName.slice(0, 3);
  days.push({ id: state.todayName, label: `Today (${short})`, slots: todaySlots });
  for (const d of p.sched.orderedDays) {
    if (d === state.todayName) continue;
    days.push({ id: d, label: d, slots: getSlotsForDay(p.sched, d) });
  }
  return days;
}

function renderScheduleSection(p) {
  if (!p.sched.hasAny) {
    return (
      '<h3 class="sched-h">Mass schedule</h3>' +
      '<p class="sched-gap"><span class="status-unlisted">' +
      '<span class="dot"></span>Mass schedule not yet listed</span></p>'
    );
  }
  const days = buildDayPills(p);
  if (!state.detailDay || !days.some((d) => d.id === state.detailDay)) {
    state.detailDay = days[0].id;
  }
  const activeDay = days.find((d) => d.id === state.detailDay) || days[0];
  const langs = Array.isArray(p.ml) ? p.ml : [];

  if (langs.length >= 2) {
    if (state.detailLang !== "All" && !langs.includes(state.detailLang)) {
      state.detailLang = "All";
    }
  } else if (langs.length === 1) {
    state.detailLang = langs[0];
  } else {
    state.detailLang = "All";
  }

  const dayTabsHtml =
    '<div class="day-tabs nsb" role="tablist" aria-label="Day of week">' +
    days
      .map((d) => {
        const sel = d.id === activeDay.id;
        return `<button class="pill-tab" role="tab" type="button"
          data-day="${esc(d.id)}" aria-selected="${sel}"
          tabindex="${sel ? "0" : "-1"}" aria-controls="sched-slots">${esc(d.label)}</button>`;
      })
      .join("") +
    "</div>";

  let langTabsHtml = "";
  if (langs.length >= 2) {
    const langOpts = ["All", ...langs];
    langTabsHtml =
      '<div class="lang-tabs nsb" role="tablist" aria-label="Mass language">' +
      langOpts
        .map((l) => {
          const sel = l === state.detailLang;
          return `<button class="lang-pill" role="tab" type="button"
            data-lang="${esc(l)}" aria-selected="${sel}"
            tabindex="${sel ? "0" : "-1"}" aria-controls="sched-slots">${esc(l)}</button>`;
        })
        .join("") +
      "</div>";
  } else if (langs.length === 1) {
    langTabsHtml =
      '<div class="lang-tabs nsb" role="tablist" aria-label="Mass language">' +
      `<button class="lang-pill" role="tab" type="button" data-lang="${esc(langs[0])}"
        aria-selected="true" tabindex="0" aria-controls="sched-slots">${esc(langs[0])}</button></div>`;
  }

  const legendHtml =
    '<div class="tod-legend">' +
    '<span class="tod-leg am"><span class="dot"></span>Morning</span>' +
    '<span class="tod-leg pm"><span class="dot"></span>Afternoon</span>' +
    '<span class="tod-leg eve"><span class="dot"></span>Evening</span></div>';

  let slotsHtml = "";
  if (activeDay.slots.length === 0) {
    slotsHtml =
      '<div id="sched-slots" role="tabpanel"><p class="sched-gap">' +
      '<span class="status-no"><span class="dot"></span>No Masses listed for this day</span></p></div>';
  } else {
    const grid = activeDay.slots
      .map((s) => {
        const sLangs = Array.isArray(s.langs) ? s.langs : [];
        const matchesLang =
          sLangs.includes(state.detailLang) ||
          (sLangs.length === 0 &&
            state.detailLang === "English" &&
            langs.includes("English"));
        const dim =
          state.detailLang !== "All" && langs.length >= 2 && !matchesLang;
        const cls = dim ? "slot slot-dim" : `slot tod-${s.bucket}`;
        return `<div class="${cls}"><div class="t">${esc(s.display)}</div></div>`;
      })
      .join("");
    slotsHtml = `<div id="sched-slots" role="tabpanel" class="slot-grid">${grid}</div>`;
  }

  return (
    `<h3 class="sched-h">Mass schedule</h3>` +
    dayTabsHtml +
    langTabsHtml +
    legendHtml +
    slotsHtml
  );
}

function renderFacts(p) {
  const rows = [
    ["Parish priest", p.cl, p.fs && p.fs.pp],
    ["Office phone", p.ph, p.fs && p.fs.ph],
    ["Email", p.em, p.fs && p.fs.em],
    ["Vicariate", p.vn, p.fs && p.fs.vi],
  ].filter(([, val]) => Boolean(val));
  if (!rows.length) return "";
  return (
    '<dl class="facts">' +
    rows
      .map(([k, v, src]) => {
        const href = safeHttps(src);
        const dd = href
          ? `<a class="plink" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>`
          : esc(v);
        return `<div class="fact-row"><dt>${esc(k)}</dt><dd>${dd}</dd></div>`;
      })
      .join("") +
    "</dl>"
  );
}

function renderDetailInto(container, key, isMobile) {
  const p = key ? state.parishByKey.get(key) : null;
  if (!p) {
    container.innerHTML =
      '<div class="detail-empty"><p class="sf" style="font-size:21px;color:#1D1B18;font-weight:600">Select a church</p>' +
      "<p>View Mass schedules, language availability, website links, and directions here.</p></div>";
    return;
  }
  const titleId = isMobile ? ' id="sheet-title"' : "";
  const altHtml = p.alt ? `<p class="detail-alt">${esc(p.alt)}</p>` : "";
  const city = p.c || "";
  let addrHtml = esc(p.a || city);
  if (city && p.a && p.a.toLowerCase().includes(city.toLowerCase())) {
    const ci = p.a.toLowerCase().lastIndexOf(city.toLowerCase());
    addrHtml =
      `${esc(p.a.slice(0, ci))}` +
      `<a class="plink-meta" href="?city=${esc(p.citySlug)}" data-city="${esc(p.citySlug)}">${esc(p.a.slice(ci, ci + city.length))}</a>` +
      `${esc(p.a.slice(ci + city.length))}`;
  }
  const provLabel =
    p.pn === "Immediately Subject to Holy See" ? p.pn : `Province of ${p.pn}`;
  const crumbParts = [provLabel, p.jn];
  if (p.vn) crumbParts.push(p.vn);

  container.innerHTML = `
    <div class="detail-inner">
      <h2 class="detail-title"${titleId}>${esc(p.primary)}</h2>
      ${altHtml}
      <p class="detail-addr">${addrHtml}</p>
      <p class="detail-crumb">${esc(crumbParts.join(" › "))}</p>
      ${buildActionButtons(p, isMobile)}
      ${renderScheduleSection(p)}
      ${renderFacts(p)}
    </div>
  `;
}

function renderDiocesesView() {
  const byProv = new Map();
  for (const j of state.jurisdictions) {
    const list = byProv.get(j.pn) || [];
    list.push(j);
    byProv.set(j.pn, list);
  }
  const provNames = [...byProv.keys()].sort((a, b) => {
    if (a === "Manila") return -1;
    if (b === "Manila") return 1;
    if (a === "Immediately Subject to Holy See") return 1;
    if (b === "Immediately Subject to Holy See") return -1;
    return a.localeCompare(b);
  });

  const q = state.query.trim().toLowerCase();
  const enrichedTotal = state.jurisdictions.filter((j) => j.pc > 0).length;
  const provHtml = provNames
    .map((pn) => {
      const allItems = byProv.get(pn);
      const items = q
        ? allItems.filter((j) => j.hay.includes(q))
        : allItems;
      if (!items.length) return "";
      const enrichedCount = items.filter((j) => j.pc > 0).length;
      const heading =
        pn === "Immediately Subject to Holy See" ? pn : `Province of ${pn}`;
      const rows = items
        .map((j) => {
          if (j.pc > 0) {
            const vicPart =
              j.vc > 0
                ? ` · ${j.vc} ${j.vc === 1 ? "vicariate" : "vicariates"}`
                : "";
            return `<button class="j-item" type="button" data-filter-jur="${esc(j.s)}">
              <span>
                <span class="j-name">${esc(j.n)}</span>
                <span class="j-rich-meta">${j.pc} churches${vicPart}</span>
              </span>
              <span class="j-browse">Browse →</span>
            </button>`;
          }
          const prelate = j.pr ? esc(j.pr) : "";
          const site = safeHttps(j.w);
          const link = site
            ? `<a class="plink-meta" href="${esc(site)}" target="_blank" rel="noopener noreferrer">${esc(hostLabel(site))}</a>`
            : "";
          const extra =
            prelate || link
              ? `<span class="j-prelate">${[prelate, link].filter(Boolean).join(" · ")}</span>`
              : "";
          return `<div class="j-item"><div>
            <span class="j-name">${esc(j.n)}</span>
            <span class="j-thin-meta">${esc(j.tl)} · Parish directory coming soon</span>
            ${extra}
          </div></div>`;
        })
        .join("");

      if (pn === "Manila" || q || state.jurisdictions.length <= 15) {
        const dioWord = items.length === 1 ? "diocese" : "dioceses";
        const meta =
          enrichedCount > 0
            ? `${items.length} ${dioWord} · ${enrichedCount} with parish data`
            : `${items.length} ${dioWord} · Coming soon`;
        return `<section class="prov-group">
          <div class="prov-head-row"><h2>${esc(heading)}</h2><span>${esc(meta)}</span></div>
          <div class="j-grid">${rows}</div>
        </section>`;
      }
      const sumMeta =
        enrichedCount > 0
          ? `${items.length} · ${enrichedCount} enriched`
          : `${items.length} · Coming soon`;
      return `<details class="prov-details">
        <summary><span>${esc(heading)}</span><span class="m">${esc(sumMeta)}</span></summary>
        <div class="j-grid">${rows}</div>
      </details>`;
    })
    .filter(Boolean)
    .join("");

  const meta = COUNTRY_UI_META[state.activeIso] || COUNTRY_UI_META.ph;
  const activeCountry = state.countries.find((c) => c.iso2 === state.activeIso);
  const cName = activeCountry ? activeCountry.name : meta.name;
  const dioTitle =
    cName === "Philippines" || cName === "United States"
      ? `The Church in the ${cName}`
      : `The Church in ${cName}`;
  const exemptCnt = (byProv.get("Immediately Subject to Holy See") || []).length;
  const provCnt = byProv.size - (exemptCnt > 0 ? 1 : 0);
  let dioSub = "";
  if (state.activeIso === "sg") {
    dioSub = `Immediately subject to the Holy See · ${state.jurisdictions.length} archdiocese · ${state.parishes.length} verified churches`;
  } else if (provCnt > 0) {
    const pWord = provCnt === 1 ? "province" : "provinces";
    const exPart = exemptCnt > 0 ? ` + ${exemptCnt} immediately subject` : "";
    const parPart =
      state.parishes.length > 0
        ? ` · ${state.parishes.length.toLocaleString()} parishes listed`
        : " · parish directory coming soon";
    dioSub = `${provCnt} ecclesiastical ${pWord}${exPart} · ${state.jurisdictions.length} jurisdictions${parPart}`;
  } else {
    dioSub = `${state.jurisdictions.length} jurisdictions · ${state.parishes.length.toLocaleString()} parishes listed`;
  }

  el.panelDioceses.innerHTML = `
    <div class="dio-view">
      <div class="dio-hero">
        <h1 class="sf">${esc(dioTitle)}</h1>
        <p>${esc(dioSub)}</p>
      </div>
      ${provHtml || '<p class="sched-gap">No dioceses match your search.</p>'}
    </div>
  `;
}

function renderSocialLinksCell(p) {
  const soc = p.soc || {};
  const entries = Object.entries(soc)
    .map(([k, v]) => [k, safeHttps(v)])
    .filter(([, u]) => Boolean(u));
  if (!entries.length) return "—";
  return (
    '<div class="soc-list">' +
    entries
      .map(
        ([k, u]) =>
          `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(SOCIAL_LABELS[k] || k)}</a>`
      )
      .join("") +
    "</div>"
  );
}

function renderParishWebsitesTable() {
  const items = state.parishes.filter((p) => {
    if (safeHttps(p.w)) return true;
    return Object.values(p.soc || {}).some((u) => Boolean(safeHttps(u)));
  });
  const tbody = items
    .map((p, i) => {
      const web = safeHttps(p.w);
      const webCell = web
        ? `<a href="${esc(web)}" target="_blank" rel="noopener noreferrer">${esc(hostLabel(web))}</a>`
        : "—";
      const cityCell = p.c
        ? `<a class="plink-meta" href="?city=${esc(p.citySlug)}" data-city="${esc(p.citySlug)}">${esc(p.c)}</a>`
        : "—";
      return `<tr>
        <td class="num">${i + 1}</td>
        <td><a class="plink" href="?church=${esc(p.key)}" data-open="${esc(p.key)}">${esc(p.primary)}</a></td>
        <td class="nowrap">${cityCell}</td>
        <td class="nowrap">${webCell}</td>
        <td>${renderSocialLinksCell(p)}</td>
      </tr>`;
    })
    .join("");
  el.panelTable.innerHTML = `
    <a class="plink-meta back-link" href="./" data-goto="churches">← Back to Churches</a>
    <div class="table-hero">
      <h1 class="sf">Parish Websites &amp; Social Connections</h1>
      <p>${items.length} parishes with verified official websites or social channels.</p>
    </div>
    <p class="scroll-cue">Swipe table horizontally to view websites and social links →</p>
    <div class="dir-table-wrap">
      <table class="dir-table">
        <thead><tr><th>#</th><th>Parish</th><th>City</th><th>Website</th><th>Social Connections</th></tr></thead>
        <tbody>${tbody}</tbody>
      </table>
    </div>
  `;
}

function renderCityTable(citySlug) {
  const city = state.cityMap.get(citySlug);
  if (!city) {
    state.view = "churches";
    renderAll();
    return;
  }
  const tbody = city.parishes
    .map((p, i) => {
      const web = safeHttps(p.w);
      const webCell = web
        ? `<a href="${esc(web)}" target="_blank" rel="noopener noreferrer">${esc(hostLabel(web))}</a>`
        : "—";
      return `<tr>
        <td class="num">${i + 1}</td>
        <td><a class="plink" href="?church=${esc(p.key)}" data-open="${esc(p.key)}">${esc(p.primary)}</a></td>
        <td>${renderStatusHtml(p, { showTimesOnNextLine: false })}</td>
        <td class="nowrap">${webCell}</td>
        <td>${renderSocialLinksCell(p)}</td>
      </tr>`;
    })
    .join("");
  const cMeta = COUNTRY_UI_META[state.activeIso] || COUNTRY_UI_META.ph;
  const citySub =
    city.name === cMeta.regionLabel
      ? `${city.parishes.length} churches in ${esc(city.name)}.`
      : `${city.parishes.length} churches in ${esc(city.name)} · ${esc(cMeta.regionLabel)}.`;
  el.panelTable.innerHTML = `
    <a class="plink-meta back-link" href="./" data-goto="churches">← Back to Churches</a>
    <div class="table-hero">
      <h1 class="sf">Churches in ${esc(city.name)}</h1>
      <p>${citySub}</p>
    </div>
    <p class="scroll-cue">Swipe table horizontally to view websites and social links →</p>
    <div class="dir-table-wrap">
      <table class="dir-table">
        <thead><tr><th>#</th><th>Parish</th><th>Masses Today</th><th>Website</th><th>Social Connections</th></tr></thead>
        <tbody>${tbody}</tbody>
      </table>
    </div>
  `;
}

function syncSelectedRowClass() {
  for (const node of el.rowsContainer.querySelectorAll(".row")) {
    node.classList.toggle("selected", node.dataset.key === state.selectedKey);
  }
}

function openChurchDetail(key, triggerEl = null) {
  if (!state.parishByKey.has(key)) return;
  state.selectedKey = key;
  state.detailDay = null;
  state.detailLang = "All";
  if (triggerEl) state.lastTriggerEl = triggerEl;
  pushUrl(false);

  if (DESKTOP_MQ.matches) {
    if (state.view !== "churches") {
      state.view = "churches";
      renderAll();
    } else {
      syncSelectedRowClass();
      renderDetailInto(el.detailPane, key, false);
    }
  } else {
    renderDetailInto(el.dialogBody, key, true);
    if (!el.dialog.open) el.dialog.showModal();
    el.dialog.scrollTop = 0;
  }
}

function closeMobileSheet({ popHistory = false } = {}) {
  if (el.dialog.open) el.dialog.close();
  state.selectedKey = null;
  if (!popHistory) pushUrl(false);
  if (state.lastTriggerEl && document.contains(state.lastTriggerEl)) {
    state.lastTriggerEl.focus();
  }
}

function renderAll() {
  const isCh = state.view === "churches";
  const isDio = state.view === "dioceses";
  const isTable = state.view === "parish-websites" || state.view === "city";

  el.tabChurches.setAttribute("aria-selected", String(isCh));
  el.tabChurches.tabIndex = isCh ? 0 : -1;
  el.tabDioceses.setAttribute("aria-selected", String(isDio));
  el.tabDioceses.tabIndex = isDio ? 0 : -1;

  el.panelChurches.hidden = !isCh;
  el.panelDioceses.hidden = !isDio;
  el.panelTable.hidden = !isTable;
  el.resultsGrid.classList.toggle("single-col", !isCh);
  el.qClear.hidden = !state.query;
  el.kbdHint.hidden = Boolean(state.query);
  el.qInput.placeholder = isDio
    ? DESKTOP_MQ.matches
      ? "Search diocese, province, or bishop"
      : "Diocese, province, or bishop"
    : DESKTOP_MQ.matches
      ? "Search church, city, diocese, or Mass language"
      : "Church, city, or diocese";

  if (isCh) {
    renderChurchesView();
  } else {
    el.heroMobile.hidden = true;
    el.heroDesktop.hidden = true;
    if (isDio) renderDiocesesView();
    else if (state.view === "parish-websites") renderParishWebsitesTable();
    else if (state.view === "city") renderCityTable(state.citySlug);
  }

  if (!DESKTOP_MQ.matches && state.selectedKey && isCh) {
    renderDetailInto(el.dialogBody, state.selectedKey, true);
    if (!el.dialog.open) el.dialog.showModal();
  } else if (el.dialog.open && (!state.selectedKey || DESKTOP_MQ.matches)) {
    el.dialog.close();
  }
}

function handleTablistKeys(ev) {
  const tab = ev.target.closest('[role="tab"]');
  if (!tab) return;
  const list = tab.closest('[role="tablist"]');
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const idx = tabs.indexOf(tab);
  let nextIdx = -1;
  if (ev.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
  else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
  else if (ev.key === "Home") nextIdx = 0;
  else if (ev.key === "End") nextIdx = tabs.length - 1;
  if (nextIdx >= 0) {
    ev.preventDefault();
    tabs[nextIdx].focus();
    tabs[nextIdx].click();
  }
}

function wireEvents() {
  let urlTimer = 0;
  el.qInput.addEventListener("input", () => {
    state.query = el.qInput.value;
    if (state.view === "parish-websites" || state.view === "city") {
      state.view = "churches";
      state.citySlug = null;
    }
    renderAll();
    clearTimeout(urlTimer);
    urlTimer = setTimeout(() => pushUrl(true), 300);
  });

  el.qClear.addEventListener("click", () => {
    state.query = "";
    el.qInput.value = "";
    el.qInput.focus();
    renderAll();
    pushUrl(true);
  });

  el.resetBtn.addEventListener("click", () => {
    state.query = "";
    state.dioceseSlug = null;
    el.qInput.value = "";
    renderAll();
    pushUrl(false);
  });

  el.tabChurches.addEventListener("click", () => {
    state.view = "churches";
    state.citySlug = null;
    pushUrl(false);
    renderAll();
  });

  el.tabDioceses.addEventListener("click", () => {
    state.view = "dioceses";
    state.citySlug = null;
    state.selectedKey = null;
    pushUrl(false);
    renderAll();
  });

  el.brandHome.addEventListener("click", (ev) => {
    ev.preventDefault();
    state.view = "churches";
    state.query = "";
    state.dioceseSlug = null;
    state.citySlug = null;
    state.selectedKey = null;
    el.qInput.value = "";
    pushUrl(false);
    renderAll();
  });

  el.ftDioceses.addEventListener("click", (ev) => {
    ev.preventDefault();
    state.view = "dioceses";
    state.citySlug = null;
    state.selectedKey = null;
    pushUrl(false);
    renderAll();
  });

  el.ftParishWebsites.addEventListener("click", (ev) => {
    ev.preventDefault();
    state.view = "parish-websites";
    state.citySlug = null;
    state.selectedKey = null;
    pushUrl(false);
    renderAll();
  });

  document.addEventListener("click", (ev) => {
    const cityLink = ev.target.closest("[data-city]");
    if (cityLink) {
      ev.preventDefault();
      state.citySlug = cityLink.dataset.city;
      state.view = "city";
      state.selectedKey = null;
      if (el.dialog.open) el.dialog.close();
      pushUrl(false);
      renderAll();
      return;
    }

    const openBtn = ev.target.closest("[data-open]");
    if (openBtn) {
      ev.preventDefault();
      openChurchDetail(openBtn.dataset.open, openBtn);
      return;
    }

    const jurBtn = ev.target.closest("[data-filter-jur]");
    if (jurBtn) {
      state.dioceseSlug = jurBtn.dataset.filterJur;
      state.query = "";
      el.qInput.value = "";
      state.view = "churches";
      state.citySlug = null;
      state.selectedKey = null;
      pushUrl(false);
      renderAll();
      return;
    }

    const gotoBtn = ev.target.closest("[data-goto]");
    if (gotoBtn) {
      ev.preventDefault();
      state.view = gotoBtn.dataset.goto;
      state.citySlug = null;
      if (state.view !== "churches") state.selectedKey = null;
      pushUrl(false);
      renderAll();
      return;
    }

    const tryBtn = ev.target.closest("[data-try]");
    if (tryBtn) {
      state.query = tryBtn.dataset.try;
      state.dioceseSlug = null;
      el.qInput.value = state.query;
      state.view = "churches";
      pushUrl(false);
      renderAll();
      return;
    }

    const dayBtn = ev.target.closest("[data-day]");
    if (dayBtn) {
      state.detailDay = dayBtn.dataset.day;
      const target = el.dialog.open ? el.dialogBody : el.detailPane;
      renderDetailInto(target, state.selectedKey, el.dialog.open);
      const refoc = target.querySelector(`[data-day="${CSS.escape(state.detailDay)}"]`);
      if (refoc) refoc.focus();
      return;
    }

    const langBtn = ev.target.closest("[data-lang]");
    if (langBtn) {
      state.detailLang = langBtn.dataset.lang;
      const target = el.dialog.open ? el.dialogBody : el.detailPane;
      renderDetailInto(target, state.selectedKey, el.dialog.open);
      const refoc = target.querySelector(`[data-lang="${CSS.escape(state.detailLang)}"]`);
      if (refoc) refoc.focus();
    }
  });

  document.addEventListener("keydown", (ev) => {
    handleTablistKeys(ev);
    if (
      ev.key === "/" &&
      document.activeElement !== el.qInput &&
      !ev.metaKey &&
      !ev.ctrlKey &&
      !ev.altKey
    ) {
      ev.preventDefault();
      el.qInput.focus();
    }
  });

  el.sheetClose.addEventListener("click", () => closeMobileSheet());
  el.dialog.addEventListener("click", (ev) => {
    if (ev.target === el.dialog) closeMobileSheet();
  });
  el.dialog.addEventListener("cancel", (ev) => {
    ev.preventDefault();
    closeMobileSheet();
  });

  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(location.search);
    const reqIso = (params.get("country") || "ph").toLowerCase();
    const validIso = state.countries.some(
      (c) => c.iso2 === reqIso && c.status === "active"
    )
      ? reqIso
      : "ph";
    if (validIso !== state.activeIso) {
      loadCountry(validIso, { push: false, preserveUrl: true }).catch((err) =>
        console.error(err)
      );
      return;
    }
    syncFromUrl();
    renderAll();
  });

  DESKTOP_MQ.addEventListener("change", () => renderAll());

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && state.view === "churches") {
          appendBatch();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el.loadSentinel);
  }
}

async function init() {
  Object.assign(el, {
    brandHome: document.getElementById("brand-home"),
    countryBtn: document.getElementById("country-btn"),
    countryMenu: document.getElementById("country-menu"),
    countryLabel: document.getElementById("country-label"),
    heroMobile: document.getElementById("hero-mobile"),
    heroMobileSub: document.getElementById("hero-mobile-sub"),
    heroDesktop: document.getElementById("hero-desktop"),
    heroDesktopSub: document.getElementById("hero-desktop-sub"),
    qInput: document.getElementById("q-input"),
    qClear: document.getElementById("q-clear"),
    kbdHint: document.getElementById("kbd-hint"),
    tabChurches: document.getElementById("tab-churches"),
    tabDioceses: document.getElementById("tab-dioceses"),
    cntChurches: document.getElementById("cnt-churches"),
    cntDioceses: document.getElementById("cnt-dioceses"),
    resultsGrid: document.getElementById("results-list"),
    panelChurches: document.getElementById("panel-churches"),
    panelDioceses: document.getElementById("panel-dioceses"),
    panelTable: document.getElementById("panel-table"),
    filterBar: document.getElementById("filter-bar"),
    filterLabel: document.getElementById("filter-label"),
    resetBtn: document.getElementById("reset-btn"),
    rowsContainer: document.getElementById("rows-container"),
    loadSentinel: document.getElementById("load-sentinel"),
    emptyView: document.getElementById("empty-view"),
    detailPane: document.getElementById("detail-pane"),
    dialog: document.getElementById("detail-dialog"),
    dialogBody: document.getElementById("detail-dialog-body"),
    sheetClose: document.getElementById("sheet-close"),
    ftDioceses: document.getElementById("ft-dioceses"),
    ftParishWebsites: document.getElementById("ft-parish-websites"),
    ftSrcPrimary: document.getElementById("ft-src-primary"),
    ftSrcGc: document.getElementById("ft-src-gc"),
    ftJur: document.getElementById("ft-jur"),
    ftMd: document.getElementById("ft-md"),
  });

  wireEvents();

  const initIsoParam = (
    new URLSearchParams(location.search).get("country") || "ph"
  ).toLowerCase();
  const prewarmIso = Object.prototype.hasOwnProperty.call(
    COUNTRY_UI_META,
    initIsoParam
  )
    ? initIsoParam
    : "ph";
  // Parallel cold fetch avoids a sequential network round-trip.
  const [countriesRes] = await Promise.all([
    fetch("./data/v1/countries.json"),
    fetchIndexPayload(prewarmIso).catch(() => null),
  ]);
  const countriesPayload = await countriesRes.json();
  state.countries = countriesPayload.countries || [];
  bindCountryMenu();

  const initialIso = state.countries.some(
    (c) => c.iso2 === initIsoParam && c.status === "active"
  )
    ? initIsoParam
    : "ph";
  await loadCountry(initialIso, { push: false, preserveUrl: true });
}

async function fetchIndexPayload(iso) {
  if (state.indexCache.has(iso)) return state.indexCache.get(iso);
  const res = await fetch(`./data/v1/${iso}/search_index.json`);
  const payload = await res.json();
  state.indexCache.set(iso, payload);
  return payload;
}

async function loadCountry(iso, { push = false, preserveUrl = false } = {}) {
  const activeCountry = state.countries.find((c) => c.iso2 === iso);
  if (!activeCountry) return;

  const indexPayload = await fetchIndexPayload(iso);
  state.activeIso = iso;
  state.timezone =
    activeCountry.timezone || (iso === "sg" ? "Asia/Singapore" : "Asia/Manila");
  document.title = `Catholic Parish Directory — ${activeCountry.name}`;
  el.countryLabel.textContent = activeCountry.name;
  updateCountryMenuState();

  const meta = COUNTRY_UI_META[iso] || COUNTRY_UI_META.ph;
  if (el.ftSrcPrimary) {
    el.ftSrcPrimary.textContent = meta.primaryLabel;
    el.ftSrcPrimary.href = meta.primaryUrl;
  }
  if (el.ftSrcGc && activeCountry.gcatholic_url) {
    el.ftSrcGc.href = activeCountry.gcatholic_url;
  }
  if (activeCountry.jurisdictions_url) {
    el.ftJur.href = activeCountry.jurisdictions_url;
  }
  if (activeCountry.markdown_index_url) {
    el.ftMd.href = activeCountry.markdown_index_url;
  }

  prepareData(indexPayload);

  el.cntChurches.textContent = String(state.parishes.length);
  el.cntDioceses.textContent = String(state.jurisdictions.length);
  if (iso === "sg") {
    el.heroMobileSub.textContent =
      `${state.parishes.length} verified churches across Singapore`;
    el.heroDesktopSub.textContent =
      `${state.parishes.length} verified churches across the Archdiocese of Singapore`;
  } else if (iso === "ph") {
    el.heroMobileSub.textContent =
      `${state.parishes.length.toLocaleString()} churches across ${state.jurisdictions.length} dioceses`;
    el.heroDesktopSub.textContent =
      `${state.parishes.length.toLocaleString()} churches across ${state.jurisdictions.length} dioceses (358 enriched in Metro Manila)`;
  } else if (state.parishes.length > 0) {
    el.heroMobileSub.textContent =
      `${state.parishes.length.toLocaleString()} churches across ${state.jurisdictions.length} dioceses`;
    el.heroDesktopSub.textContent =
      `${state.parishes.length.toLocaleString()} churches across ${state.jurisdictions.length} dioceses in ${activeCountry.name}`;
  } else {
    el.heroMobileSub.textContent =
      `${state.jurisdictions.length} dioceses · parish directory coming soon`;
    el.heroDesktopSub.textContent =
      `${state.jurisdictions.length} dioceses in ${activeCountry.name} · parish directory coming soon`;
  }

  if (preserveUrl) {
    syncFromUrl();
  } else {
    state.view = state.parishes.length === 0 ? "dioceses" : "churches";
    state.query = "";
    state.dioceseSlug = null;
    state.citySlug = null;
    state.selectedKey = null;
    state.detailDay = null;
    state.detailLang = "All";
    el.qInput.value = "";
    if (el.dialog.open) el.dialog.close();
    if (push) pushUrl(false);
  }
  renderAll();
}

init().catch((err) => {
  console.error(err);
  if (el.heroMobileSub) {
    el.heroMobileSub.textContent = "Unable to load directory data.";
  }
});
