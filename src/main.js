import { LABS, LAB_MAP, QUICK_JUMP_ITEMS, FEATURES, UI_TEXT } from './data/labs.js';
import { LAB_GROUPS, EXPERIMENTS_CATALOG } from './data/catalog.js';
import { createStageCanvas } from './stageCanvas.js';

const LANG_STORAGE_KEY = 'physics-hub-lang';
const THEME_STORAGE_KEY = 'physics-hub-theme';
const VALID_LANGS = new Set(['en', 'zh-Hant', 'zh-Hans']);
const VALID_LABS = new Set(LABS.map((l) => l.id));
const INITIAL_ALL_LIMIT = 18;

const EXP_LOOKUP = new Map(
  EXPERIMENTS_CATALOG.map((exp) => [`${exp.lab}:${exp.id}`, exp])
);

const state = {
  lang: 'en',
  theme: 'dark',
  activeStageLab: 'optics',
  explorerLab: 'all',
  explorerGroup: 'all',
  explorerQuery: '',
  showAllExplorer: false,
  cmdOpen: false,
  cmdSelectedIdx: 0,
  cmdMatches: [],
};

// ─── DOM References ──────────────────────────────────────────────────────
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeToggleLabel = document.getElementById('theme-toggle-label');
const sharePortalBtn = document.getElementById('share-portal-btn');
const sharePortalLabel = document.getElementById('share-portal-label');
const langSwitcher = document.getElementById('lang-switcher');

const heroSearchInput = document.getElementById('hero-search-input');
const heroSearchDropdown = document.getElementById('hero-search-dropdown');
const quickJumpChips = document.getElementById('quick-jump-chips');

const stageDot = document.getElementById('stage-dot');
const stageTitle = document.getElementById('stage-title');
const stageEq = document.getElementById('stage-eq');
const stageLaunchLink = document.getElementById('stage-launch-link');
const stageTabs = document.getElementById('stage-tabs');
const heroStageCanvas = document.getElementById('hero-stage-canvas');

const labsGrid = document.getElementById('labs-grid');
const explorerLabFilters = document.getElementById('explorer-lab-filters');
const explorerGroupFilters = document.getElementById('explorer-group-filters');
const explorerSearchInput = document.getElementById('explorer-search-input');
const explorerMatchCount = document.getElementById('explorer-match-count');
const explorerGrid = document.getElementById('explorer-grid');
const explorerFooter = document.getElementById('explorer-footer');
const explorerShowAllBtn = document.getElementById('explorer-show-all-btn');
const featuresGrid = document.getElementById('features-grid');
const footerLabLinks = document.getElementById('footer-lab-links');

const cmdOpenBtn = document.getElementById('cmd-open-btn');
const cmdModal = document.getElementById('cmd-modal');
const cmdBackdrop = document.getElementById('cmd-backdrop');
const cmdInput = document.getElementById('cmd-input');
const cmdResults = document.getElementById('cmd-results');
const cmdCountHint = document.getElementById('cmd-count-hint');

// ─── Helpers ─────────────────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildLabUrl(labId, expId = null) {
  const lab = LAB_MAP[labId];
  if (!lab) return '#';
  const qp = new URLSearchParams();
  if (expId) qp.set('exp', expId);
  if (state.lang !== 'en') qp.set('lang', state.lang);
  if (state.theme !== 'dark') qp.set('theme', state.theme);
  const hash = qp.toString();
  return hash ? `${lab.url}#${hash}` : lab.url;
}

function buildPortalShareUrl() {
  const qp = new URLSearchParams();
  if (state.lang !== 'en') qp.set('lang', state.lang);
  if (state.theme !== 'dark') qp.set('theme', state.theme);
  if (state.explorerLab !== 'all') qp.set('lab', state.explorerLab);
  if (state.explorerQuery.trim()) qp.set('q', state.explorerQuery.trim());
  const hash = qp.toString();
  const base = `${window.location.origin}${window.location.pathname}${window.location.search}`;
  return hash ? `${base}#${hash}` : base;
}

function syncPortalHash() {
  const qp = new URLSearchParams();
  if (state.lang !== 'en') qp.set('lang', state.lang);
  if (state.theme !== 'dark') qp.set('theme', state.theme);
  if (state.explorerLab !== 'all') qp.set('lab', state.explorerLab);
  if (state.explorerQuery.trim()) qp.set('q', state.explorerQuery.trim());
  const hash = qp.toString();
  try {
    const nextUrl = hash ? `#${hash}` : `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, '', nextUrl);
  } catch {}
}

function searchExperiments(query, limit = 144) {
  const q = query.trim().toLowerCase();
  if (!q) return EXPERIMENTS_CATALOG.slice(0, limit);
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = [];
  for (const exp of EXPERIMENTS_CATALOG) {
    const lab = LAB_MAP[exp.lab];
    const titleHay = `${exp.title.en} ${exp.title['zh-Hant']} ${exp.title['zh-Hans']} ${exp.id}`.toLowerCase();
    const fullHay = `${titleHay} ${exp.group.en} ${exp.group['zh-Hant']} ${exp.group['zh-Hans']} ${exp.desc.en} ${exp.desc['zh-Hant']} ${exp.desc['zh-Hans']} ${lab.title.en} ${lab.title['zh-Hant']} ${lab.title['zh-Hans']}`.toLowerCase();

    if (!terms.every((term) => fullHay.includes(term))) continue;

    let score = 0;
    for (const term of terms) {
      if (titleHay.includes(term)) score += 4;
      if (exp.title[state.lang].toLowerCase().startsWith(term)) score += 3;
      if (exp.group[state.lang].toLowerCase().includes(term)) score += 2;
      score += 1;
    }
    scored.push({ exp, score });
  }

  scored.sort((a, b) => b.score - a.score || a.exp.num - b.exp.num);
  return scored.slice(0, limit).map((s) => s.exp);
}

// ─── Initialization from storage + hash ──────────────────────────────────
function initState() {
  try {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    if (savedLang && VALID_LANGS.has(savedLang)) state.lang = savedLang;
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'dark' || savedTheme === 'projector') state.theme = savedTheme;
  } catch {}

  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash && rawHash.includes('=')) {
    try {
      const qp = new URLSearchParams(rawHash);
      const hLang = qp.get('lang');
      const hTheme = qp.get('theme');
      const hLab = qp.get('lab');
      const hQ = qp.get('q');
      if (hLang && VALID_LANGS.has(hLang)) state.lang = hLang;
      if (hTheme === 'dark' || hTheme === 'projector') state.theme = hTheme;
      if (hLab && VALID_LABS.has(hLab)) {
        state.explorerLab = hLab;
        state.activeStageLab = hLab;
      }
      if (hQ) {
        state.explorerQuery = hQ;
        explorerSearchInput.value = hQ;
      }
    } catch {}
  }
}

// ─── Rendering ───────────────────────────────────────────────────────────
function applyTheme() {
  if (state.theme === 'projector') {
    document.documentElement.setAttribute('data-theme', 'projector');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const t = UI_TEXT[state.lang];
  themeToggleLabel.textContent = state.theme === 'dark' ? t.themeToProjector : t.themeToDark;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, state.theme);
  } catch {}
  refreshAllLinks();
  syncPortalHash();
}

function applyLanguage() {
  const t = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  heroSearchInput.placeholder = t.heroSearchPlaceholder;
  explorerSearchInput.placeholder = t.explorerSearchPlaceholder;
  cmdInput.placeholder = t.cmdPlaceholder;
  themeToggleLabel.textContent = state.theme === 'dark' ? t.themeToProjector : t.themeToDark;

  langSwitcher.querySelectorAll('.lang-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
  });

  try {
    localStorage.setItem(LANG_STORAGE_KEY, state.lang);
  } catch {}

  renderQuickJump();
  renderStageChrome();
  renderLabsGrid();
  renderExplorer();
  renderFeatures();
  renderFooterLinks();
  if (state.cmdOpen) renderCmdResults();
  syncPortalHash();
}

function renderQuickJump() {
  quickJumpChips.innerHTML = QUICK_JUMP_ITEMS.map(({ lab: labId, id }) => {
    const lab = LAB_MAP[labId];
    const exp = EXP_LOOKUP.get(`${labId}:${id}`);
    if (!lab || !exp) return '';
    return `
      <a class="quick-chip" href="${escapeHtml(buildLabUrl(labId, id))}" target="_blank" rel="noopener noreferrer" data-link-lab="${labId}" data-link-exp="${id}">
        <span class="quick-chip-dot" style="background: ${lab.accent};"></span>
        <span>${escapeHtml(exp.title[state.lang])}</span>
      </a>
    `;
  }).join('');
}

function renderStageChrome() {
  const t = UI_TEXT[state.lang];
  const lab = LAB_MAP[state.activeStageLab] || LABS[0];

  stageDot.style.background = lab.accent;
  stageTitle.textContent = `${lab.title[state.lang]}`;
  stageEq.textContent = lab.equation;
  stageLaunchLink.href = buildLabUrl(lab.id);
  stageLaunchLink.style.background = lab.accent;
  stageLaunchLink.innerHTML = `${escapeHtml(t.openLab)} ↗`;

  stageTabs.innerHTML = LABS.map((item) => {
    const active = item.id === state.activeStageLab;
    const style = active
      ? `background: ${item.accentBg}; color: ${item.accent}; border-color: ${item.accent};`
      : '';
    return `
      <button
        type="button"
        class="stage-tab-btn"
        role="tab"
        aria-selected="${active}"
        data-stage-lab="${item.id}"
        style="${style}"
      >${escapeHtml(item.short[state.lang])}</button>
    `;
  }).join('');

  stageTabs.querySelectorAll('.stage-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeStageLab = btn.getAttribute('data-stage-lab');
      renderStageChrome();
    });
  });
}

function renderLabsGrid() {
  const t = UI_TEXT[state.lang];

  labsGrid.innerHTML = LABS.map((lab) => {
    const groups = LAB_GROUPS[lab.id] || [];
    const groupsHtml = groups
      .map(
        (g) => `
        <button
          type="button"
          class="lab-group-pill"
          data-filter-lab="${lab.id}"
          data-filter-group="${escapeHtml(g.en)}"
        >${escapeHtml(g[state.lang])} (${g.count})</button>`
      )
      .join('');

    const featuredHtml = lab.featuredIds
      .map((expId) => {
        const exp = EXP_LOOKUP.get(`${lab.id}:${expId}`);
        if (!exp) return '';
        return `
          <a
            class="lab-featured-link"
            href="${escapeHtml(buildLabUrl(lab.id, exp.id))}"
            target="_blank"
            rel="noopener noreferrer"
            data-link-lab="${lab.id}"
            data-link-exp="${exp.id}"
          >
            <span>• ${escapeHtml(exp.title[state.lang])}</span>
            <span>↗</span>
          </a>`;
      })
      .join('');

    return `
      <article class="lab-card" style="--card-accent: ${lab.accent};" data-hover-lab="${lab.id}">
        <div class="lab-card-top">
          <div class="lab-card-header">
            <div class="lab-card-identity">
              <div class="lab-icon-box" style="background: ${lab.accentBg}; border: 1px solid ${lab.accent}44;">
                ${lab.icon}
              </div>
              <div style="min-width: 0;">
                <div class="lab-unit" style="color: ${lab.accent};">${escapeHtml(lab.unit[state.lang])}</div>
                <h3 class="lab-name">${escapeHtml(lab.title[state.lang])}</h3>
              </div>
            </div>
            <span class="lab-count-badge" style="background: ${lab.accentBg}; color: ${lab.accent}; border: 1px solid ${lab.accent}44;">24</span>
          </div>

          <p class="lab-desc">${escapeHtml(lab.desc[state.lang])}</p>

          <div class="lab-groups">${groupsHtml}</div>

          <div class="lab-featured">
            <div class="lab-featured-label">${escapeHtml(t.featuredLabel)}</div>
            ${featuredHtml}
          </div>
        </div>

        <div class="lab-card-footer">
          <span class="lab-feature-tag">${escapeHtml(lab.badge[state.lang])}</span>
          <a
            class="lab-launch-btn"
            href="${escapeHtml(buildLabUrl(lab.id))}"
            target="_blank"
            rel="noopener noreferrer"
            style="background: ${lab.accent};"
            data-link-lab="${lab.id}"
          >
            <span>${escapeHtml(t.openLab)}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  labsGrid.querySelectorAll('[data-hover-lab]').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      const id = card.getAttribute('data-hover-lab');
      if (state.activeStageLab !== id) {
        state.activeStageLab = id;
        renderStageChrome();
      }
    });
  });

  labsGrid.querySelectorAll('.lab-group-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.explorerLab = pill.getAttribute('data-filter-lab');
      state.explorerGroup = pill.getAttribute('data-filter-group');
      state.showAllExplorer = true;
      renderExplorer();
      syncPortalHash();
      document.getElementById('section-explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderExplorer() {
  const t = UI_TEXT[state.lang];

  // Primary Lab filter pills
  const filterDefs = [
    { id: 'all', label: `${t.allLabs} (144)`, accent: 'var(--accent)' },
    ...LABS.map((l) => ({ id: l.id, label: `${l.short[state.lang]} (24)`, accent: l.accent })),
  ];

  explorerLabFilters.innerHTML = filterDefs
    .map((f) => {
      const active = state.explorerLab === f.id;
      return `
        <button
          type="button"
          class="filter-pill ${active ? 'active' : ''}"
          role="tab"
          aria-selected="${active}"
          data-exp-lab-filter="${f.id}"
          style="${active ? `background: ${f.accent};` : ''}"
        >${escapeHtml(f.label)}</button>`;
    })
    .join('');

  explorerLabFilters.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.explorerLab = btn.getAttribute('data-exp-lab-filter');
      state.explorerGroup = 'all';
      state.showAllExplorer = state.explorerLab !== 'all';
      if (state.explorerLab !== 'all') {
        state.activeStageLab = state.explorerLab;
        renderStageChrome();
      }
      renderExplorer();
      syncPortalHash();
    });
  });

  // Secondary thematic group filters when a specific lab is active
  if (state.explorerLab !== 'all') {
    const groups = LAB_GROUPS[state.explorerLab] || [];
    explorerGroupFilters.hidden = false;
    explorerGroupFilters.innerHTML = [
      `<button type="button" class="subgroup-pill ${state.explorerGroup === 'all' ? 'active' : ''}" data-group-filter="all">${escapeHtml(t.allGroups)} (24)</button>`,
      ...groups.map(
        (g) => `
          <button
            type="button"
            class="subgroup-pill ${state.explorerGroup === g.en ? 'active' : ''}"
            data-group-filter="${escapeHtml(g.en)}"
          >${escapeHtml(g[state.lang])} (${g.count})</button>`
      ),
    ].join('');

    explorerGroupFilters.querySelectorAll('.subgroup-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.explorerGroup = btn.getAttribute('data-group-filter');
        renderExplorer();
      });
    });
  } else {
    explorerGroupFilters.hidden = true;
    explorerGroupFilters.innerHTML = '';
  }

  // Filter experiments
  let list = state.explorerQuery.trim()
    ? searchExperiments(state.explorerQuery, 144)
    : EXPERIMENTS_CATALOG;

  if (state.explorerLab !== 'all') {
    list = list.filter((e) => e.lab === state.explorerLab);
  }
  if (state.explorerGroup !== 'all') {
    list = list.filter((e) => e.group.en === state.explorerGroup);
  }

  explorerMatchCount.textContent = String(list.length);

  if (list.length === 0) {
    explorerGrid.innerHTML = `<div class="search-empty" style="grid-column: 1 / -1;">${escapeHtml(t.noMatches)}</div>`;
    explorerFooter.hidden = true;
    return;
  }

  const shouldTruncate =
    state.explorerLab === 'all' &&
    !state.explorerQuery.trim() &&
    !state.showAllExplorer &&
    list.length > INITIAL_ALL_LIMIT;

  const visibleList = shouldTruncate ? list.slice(0, INITIAL_ALL_LIMIT) : list;

  explorerGrid.innerHTML = visibleList
    .map((exp) => {
      const lab = LAB_MAP[exp.lab];
      const numLabel = String(exp.num).padStart(2, '0');
      return `
        <a
          class="exp-card"
          href="${escapeHtml(buildLabUrl(exp.lab, exp.id))}"
          target="_blank"
          rel="noopener noreferrer"
          style="--exp-accent: ${lab.accent};"
          data-link-lab="${exp.lab}"
          data-link-exp="${exp.id}"
        >
          <div>
            <div class="exp-card-meta">
              <span class="exp-card-lab">
                <span class="exp-dot" style="background: ${lab.accent};"></span>
                <span class="exp-lab-name" style="color: ${lab.accent};">${escapeHtml(lab.short[state.lang])}</span>
                <span class="exp-group-name">· ${escapeHtml(exp.group[state.lang])}</span>
              </span>
              <span class="exp-num">#${numLabel}</span>
            </div>
            <h3 class="exp-title">${escapeHtml(exp.title[state.lang])}</h3>
            <p class="exp-desc">${escapeHtml(exp.desc[state.lang])}</p>
          </div>
          <div class="exp-card-foot">${escapeHtml(t.launchExp)}</div>
        </a>
      `;
    })
    .join('');

  if (state.explorerLab === 'all' && !state.explorerQuery.trim() && list.length > INITIAL_ALL_LIMIT) {
    explorerFooter.hidden = false;
    explorerShowAllBtn.textContent = state.showAllExplorer
      ? t.showLess
      : `${t.showAllPrefix} ${list.length} ${t.experimentsUnit}`;
  } else {
    explorerFooter.hidden = true;
  }
}

function renderFeatures() {
  featuresGrid.innerHTML = FEATURES.map(
    (f) => `
    <div class="feature-card">
      <span class="feature-key" style="background: ${f.color}22; color: ${f.color}; border: 1px solid ${f.color}44;">${escapeHtml(f.key)}</span>
      <h3 class="feature-title">${escapeHtml(f.title[state.lang])}</h3>
      <p class="feature-desc">${escapeHtml(f.desc[state.lang])}</p>
    </div>`
  ).join('');
}

function renderFooterLinks() {
  footerLabLinks.innerHTML = LABS.map(
    (lab) => `
    <a href="${escapeHtml(buildLabUrl(lab.id))}" target="_blank" rel="noopener noreferrer" data-link-lab="${lab.id}">
      ${escapeHtml(lab.short[state.lang])}
    </a>`
  ).join('');
}

function refreshAllLinks() {
  document.querySelectorAll('a[data-link-lab]').forEach((a) => {
    const labId = a.getAttribute('data-link-lab');
    const expId = a.getAttribute('data-link-exp') || null;
    a.href = buildLabUrl(labId, expId);
  });
  stageLaunchLink.href = buildLabUrl(state.activeStageLab);
}

// ─── Hero Dropdown Search ────────────────────────────────────────────────
function renderHeroDropdown() {
  const q = heroSearchInput.value.trim();
  if (!q) {
    heroSearchDropdown.hidden = true;
    heroSearchDropdown.innerHTML = '';
    return;
  }
  const matches = searchExperiments(q, 8);
  const t = UI_TEXT[state.lang];

  if (matches.length === 0) {
    heroSearchDropdown.innerHTML = `<div class="search-empty">${escapeHtml(t.noMatches)}</div>`;
  } else {
    heroSearchDropdown.innerHTML = matches
      .map((exp) => {
        const lab = LAB_MAP[exp.lab];
        return `
          <a
            class="search-result-row"
            role="option"
            href="${escapeHtml(buildLabUrl(exp.lab, exp.id))}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div class="search-result-main">
              <span class="search-lab-tag" style="background: ${lab.accentBg}; color: ${lab.accent};">${escapeHtml(lab.short[state.lang])}</span>
              <div class="search-result-text">
                <div class="search-result-title">${escapeHtml(exp.title[state.lang])}</div>
                <div class="search-result-group">${escapeHtml(exp.group[state.lang])}</div>
              </div>
            </div>
            <span class="search-result-arrow">${escapeHtml(t.launchExp)}</span>
          </a>`;
      })
      .join('');
  }
  heroSearchDropdown.hidden = false;
}

// ─── Command Palette (/ or ⌘K) ───────────────────────────────────────────
function openCmdPalette() {
  state.cmdOpen = true;
  state.cmdSelectedIdx = 0;
  cmdModal.hidden = false;
  cmdInput.value = '';
  renderCmdResults();
  window.setTimeout(() => cmdInput.focus(), 20);
}

function closeCmdPalette() {
  state.cmdOpen = false;
  cmdModal.hidden = true;
}

function renderCmdResults() {
  const t = UI_TEXT[state.lang];
  const q = cmdInput.value.trim();
  const matches = searchExperiments(q, 24);
  state.cmdMatches = matches;
  if (state.cmdSelectedIdx >= matches.length) state.cmdSelectedIdx = 0;
  cmdCountHint.textContent = q ? `${matches.length} / 144` : '144';

  if (matches.length === 0) {
    cmdResults.innerHTML = `<div class="search-empty">${escapeHtml(t.noMatches)}</div>`;
    return;
  }

  cmdResults.innerHTML = matches
    .map((exp, idx) => {
      const lab = LAB_MAP[exp.lab];
      return `
        <a
          class="search-result-row ${idx === state.cmdSelectedIdx ? 'active' : ''}"
          role="option"
          aria-selected="${idx === state.cmdSelectedIdx}"
          href="${escapeHtml(buildLabUrl(exp.lab, exp.id))}"
          target="_blank"
          rel="noopener noreferrer"
          data-cmd-idx="${idx}"
        >
          <div class="search-result-main">
            <span class="search-lab-tag" style="background: ${lab.accentBg}; color: ${lab.accent};">${escapeHtml(lab.short[state.lang])}</span>
            <div class="search-result-text">
              <div class="search-result-title">${escapeHtml(exp.title[state.lang])}</div>
              <div class="search-result-group">${escapeHtml(exp.group[state.lang])}</div>
            </div>
          </div>
          <span class="search-result-arrow">${escapeHtml(t.launchExp)}</span>
        </a>`;
    })
    .join('');

  const activeEl = cmdResults.querySelector('.search-result-row.active');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
}

// ─── Event Wiring ────────────────────────────────────────────────────────
themeToggleBtn.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'projector' : 'dark';
  applyTheme();
});

langSwitcher.querySelectorAll('.lang-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang = btn.getAttribute('data-lang');
    if (nextLang && VALID_LANGS.has(nextLang)) {
      state.lang = nextLang;
      applyLanguage();
    }
  });
});

let shareResetTimer = null;
sharePortalBtn.addEventListener('click', async () => {
  const url = buildPortalShareUrl();
  const t = UI_TEXT[state.lang];
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const tmp = document.createElement('input');
    tmp.value = url;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
  }
  sharePortalLabel.textContent = t.copiedBtn;
  clearTimeout(shareResetTimer);
  shareResetTimer = window.setTimeout(() => {
    sharePortalLabel.textContent = UI_TEXT[state.lang].shareBtn;
  }, 1800);
});

heroSearchInput.addEventListener('input', renderHeroDropdown);
heroSearchInput.addEventListener('focus', () => {
  if (heroSearchInput.value.trim()) renderHeroDropdown();
});

document.addEventListener('click', (e) => {
  if (!heroSearchInput.contains(e.target) && !heroSearchDropdown.contains(e.target)) {
    heroSearchDropdown.hidden = true;
  }
});

explorerSearchInput.addEventListener('input', () => {
  state.explorerQuery = explorerSearchInput.value;
  renderExplorer();
  syncPortalHash();
});

explorerShowAllBtn.addEventListener('click', () => {
  state.showAllExplorer = !state.showAllExplorer;
  renderExplorer();
});

cmdOpenBtn.addEventListener('click', openCmdPalette);
cmdBackdrop.addEventListener('click', closeCmdPalette);
cmdInput.addEventListener('input', () => {
  state.cmdSelectedIdx = 0;
  renderCmdResults();
});

document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA';

  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (state.cmdOpen) closeCmdPalette();
    else openCmdPalette();
    return;
  }

  if (!typing && e.key === '/') {
    e.preventDefault();
    openCmdPalette();
    return;
  }

  if (!state.cmdOpen) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeCmdPalette();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (state.cmdMatches.length) {
      state.cmdSelectedIdx = (state.cmdSelectedIdx + 1) % state.cmdMatches.length;
      renderCmdResults();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (state.cmdMatches.length) {
      state.cmdSelectedIdx =
        (state.cmdSelectedIdx - 1 + state.cmdMatches.length) % state.cmdMatches.length;
      renderCmdResults();
    }
  } else if (e.key === 'Enter' && state.cmdMatches.length) {
    e.preventDefault();
    const chosen = state.cmdMatches[state.cmdSelectedIdx];
    if (chosen) {
      window.open(buildLabUrl(chosen.lab, chosen.id), '_blank', 'noopener,noreferrer');
      closeCmdPalette();
    }
  }
});

// Highlight active nav anchor on scroll
const navLinks = Array.from(document.querySelectorAll('.topbar-nav .nav-link'));
const sectionIds = ['section-labs', 'section-explorer', 'section-features'];
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    }
  },
  { rootMargin: '-30% 0px -55% 0px' }
);
sectionIds.forEach((id) => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});

// ─── Boot ────────────────────────────────────────────────────────────────
initState();
applyTheme();
applyLanguage();

createStageCanvas(heroStageCanvas, () => ({
  activeLab: state.activeStageLab,
  theme: state.theme,
}));
