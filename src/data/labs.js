// Authoritative metadata for the 6 Interactive 3D Physics Laboratories + UI i18n

export const LABS = [
  {
    id: 'heat',
    unit: {
      en: 'UNIT I · HEAT & GASES',
      'zh-Hant': '單元一 · 熱和氣體',
      'zh-Hans': '单元一 · 热和气体',
    },
    short: { en: 'Heat', 'zh-Hant': '熱學', 'zh-Hans': '热学' },
    title: {
      en: 'Heat & Gases Lab',
      'zh-Hant': '熱與氣體實驗室',
      'zh-Hans': '热与气体实验室',
    },
    desc: {
      en: 'Calorimetry, latent heat, thermal transfer, gas laws, and 3D kinetic theory of gases.',
      'zh-Hant': '量熱學、比熱容量與潛熱、熱傳遞、氣體定律與三維氣體分子運動論。',
      'zh-Hans': '量热学、比热容与潜热、热传递、气体定律与三维气体分子动理论。',
    },
    url: 'https://yeungwk9090.github.io/heat-gases-lab-3d/',
    accent: '#f97316',
    accentBg: 'rgba(249, 115, 22, 0.14)',
    equation: 'pV = nRT   ·   E = mcΔT',
    badge: {
      en: '°C / K Toggle · Web Audio',
      'zh-Hant': '°C / K 切換 · 音效',
      'zh-Hans': '°C / K 切换 · 音效',
    },
    featuredIds: ['boylesLaw', 'specificHeatLiquid', 'kineticTheoryBox'],
    icon: `<svg viewBox="0 0 28 28" width="22" height="22" fill="none">
      <defs>
        <linearGradient id="hubHeatGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="50%" stop-color="#f97316" />
          <stop offset="100%" stop-color="#ef4444" />
        </linearGradient>
      </defs>
      <rect x="11.2" y="3.2" width="5.6" height="15.2" rx="2.8" stroke="#94a3b8" stroke-width="1.4" />
      <circle cx="14" cy="20.6" r="4.1" fill="url(#hubHeatGrad)" />
      <line x1="14" y1="18.2" x2="14" y2="7.2" stroke="url(#hubHeatGrad)" stroke-width="2.4" stroke-linecap="round" />
      <path d="M5.2 9.5c1-1.3 1-2.7 0-4M22.8 11.5c1-1.3 1-2.7 0-4" stroke="#fb923c" stroke-width="1.35" stroke-linecap="round" />
      <circle cx="6.2" cy="17.5" r="1.3" fill="#38bdf8" />
      <circle cx="22.4" cy="16.5" r="1.3" fill="#fbbf24" />
    </svg>`,
  },
  {
    id: 'mechanics',
    unit: {
      en: 'UNIT II · FORCE & MOTION',
      'zh-Hant': '單元二 · 力和運動',
      'zh-Hans': '单元二 · 力和运动',
    },
    short: { en: 'Mechanics', 'zh-Hant': '力學', 'zh-Hans': '力学' },
    title: {
      en: 'Mechanics Lab',
      'zh-Hant': '力學實驗室',
      'zh-Hans': '力学实验室',
    },
    desc: {
      en: 'Kinematics, Newton’s laws, 3D free-body vectors, momentum collisions, SHM, and orbital gravity.',
      'zh-Hant': '運動學、牛頓運動定律、三維受力分析、動量碰撞、簡諧運動與萬有引力。',
      'zh-Hans': '运动学、牛顿运动定律、三维受力分析、动量碰撞、简谐运动与万有引力。',
    },
    url: 'https://yeungwk9090.github.io/mechanics-lab-3d/',
    accent: '#34d399',
    accentBg: 'rgba(52, 211, 153, 0.14)',
    equation: 'F = ma   ·   v² = u² + 2as',
    badge: {
      en: '3D FBD Vectors · Slow-Mo',
      'zh-Hant': '三維力矢量 · 慢動作',
      'zh-Hans': '三维力矢量 · 慢动作',
    },
    featuredIds: ['projectileMotion', 'newtonsSecondLaw', 'energyRollerCoaster'],
    icon: `<svg viewBox="0 0 28 28" width="22" height="22" fill="none">
      <defs>
        <linearGradient id="hubMechGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#34d399" />
          <stop offset="55%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#fbbf24" />
        </linearGradient>
      </defs>
      <circle cx="9.5" cy="18.5" r="5.2" stroke="url(#hubMechGrad)" stroke-width="1.8" />
      <circle cx="9.5" cy="18.5" r="1.7" fill="#34d399" />
      <path d="M13.2 14.8L22.5 5.5" stroke="#fbbf24" stroke-width="2.1" stroke-linecap="round" />
      <polyline points="17.2 5.5 22.5 5.5 22.5 10.8" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M9.5 18.5h13" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="2.4 2" stroke-linecap="round" />
      <path d="M9.5 18.5V6.5" stroke="#34d399" stroke-width="1.4" stroke-dasharray="2.4 2" stroke-linecap="round" />
    </svg>`,
  },
  {
    id: 'waves',
    unit: {
      en: 'UNIT III-A · WAVE MOTION',
      'zh-Hant': '單元三 A · 波動與聲學',
      'zh-Hans': '单元三 A · 波动与声学',
    },
    short: { en: 'Waves', 'zh-Hant': '波動', 'zh-Hans': '波动' },
    title: {
      en: 'Waves & Sound Lab',
      'zh-Hant': '波動與聲學實驗室',
      'zh-Hans': '波动与声学实验室',
    },
    desc: {
      en: 'Ripple tanks, stationary waves, CRO oscilloscope, Doppler effect, ultrasound imaging, and ANC.',
      'zh-Hant': '水波槽、駐波共鳴、示波器、多普勒效應、超聲波成像與主動降噪耳機。',
      'zh-Hans': '水波槽、驻波共鸣、示波器、多普勒效应、超声波成像与主动降噪耳机。',
    },
    url: 'https://yeungwk9090.github.io/waves-lab-3d/',
    accent: '#38bdf8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    equation: 'v = fλ   ·   f′ = f · v / (v ∓ v_s)',
    badge: {
      en: 'Web Audio Synth · CRO',
      'zh-Hant': '實時合成聲波 · 示波器',
      'zh-Hans': '实时合成声波 · 示波器',
    },
    featuredIds: ['dopplerEffect', 'croWaveforms', 'airColumns'],
    icon: `<svg viewBox="0 0 28 28" width="22" height="22" fill="none">
      <defs>
        <linearGradient id="hubWaveGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="50%" stop-color="#34d399" />
          <stop offset="100%" stop-color="#a78bfa" />
        </linearGradient>
      </defs>
      <line x1="2" y1="14" x2="26" y2="14" stroke="rgba(148,163,184,0.4)" stroke-width="1" stroke-dasharray="2 2" />
      <path d="M2 14 C 5.5 4, 8.5 4, 12 14 S 18.5 24, 22 14 S 25 9, 26 11" stroke="url(#hubWaveGrad)" stroke-width="2.1" stroke-linecap="round" />
      <circle cx="7" cy="6.5" r="1.8" fill="#fbbf24" />
      <circle cx="17" cy="21.5" r="1.8" fill="#38bdf8" />
    </svg>`,
  },
  {
    id: 'optics',
    unit: {
      en: 'UNIT III-B · LIGHT & OPTICS',
      'zh-Hant': '單元三 B · 光學',
      'zh-Hans': '单元三 B · 光学',
    },
    short: { en: 'Optics', 'zh-Hant': '光學', 'zh-Hans': '光学' },
    title: {
      en: 'Optics Lab',
      'zh-Hant': '光學實驗室',
      'zh-Hans': '光学实验室',
    },
    desc: {
      en: 'Refraction, total internal reflection, thin lenses, eye defects, rainbows, polarisation, and gratings.',
      'zh-Hant': '折射與全內反射、薄透鏡成像、視力矯正、彩虹、偏振與繞射光柵實驗。',
      'zh-Hans': '折射与全内反射、薄透镜成像、视力矫正、彩虹、偏振与衍射光栅实验。',
    },
    url: 'https://yeungwk9090.github.io/optics-lab-3d/',
    accent: '#a78bfa',
    accentBg: 'rgba(167, 139, 250, 0.14)',
    equation: 'n₁ sin θ₁ = n₂ sin θ₂   ·   1/u + 1/v = 1/f',
    badge: {
      en: '3D Optical Bench · Image View',
      'zh-Hant': '3D 光具座 · 實時成像預覽',
      'zh-Hans': '3D 光具座 · 实时成像预览',
    },
    featuredIds: ['thinLenses', 'triangularPrism', 'doubleSlit'],
    icon: `<svg viewBox="0 0 28 28" width="22" height="22" fill="none">
      <defs>
        <linearGradient id="hubPrismGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="50%" stop-color="#a78bfa" />
          <stop offset="100%" stop-color="#fbbf24" />
        </linearGradient>
      </defs>
      <polygon points="14,3 25,23 3,23" fill="rgba(56,189,248,0.14)" stroke="url(#hubPrismGrad)" stroke-width="1.8" stroke-linejoin="round" />
      <line x1="1" y1="16" x2="8.5" y2="13" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" />
      <line x1="8.5" y1="13" x2="19.5" y2="13.8" stroke="#f87171" stroke-width="1.3" />
      <line x1="8.5" y1="13" x2="20.4" y2="15.5" stroke="#a78bfa" stroke-width="1.3" />
      <line x1="19.5" y1="13.8" x2="27" y2="16.5" stroke="#f87171" stroke-width="1.4" stroke-linecap="round" />
      <line x1="20.4" y1="15.5" x2="27" y2="21" stroke="#a78bfa" stroke-width="1.4" stroke-linecap="round" />
    </svg>`,
  },
  {
    id: 'em',
    unit: {
      en: 'UNIT IV · ELECTRICITY & MAGNETISM',
      'zh-Hant': '單元四 · 電和磁',
      'zh-Hans': '单元四 · 电和磁',
    },
    short: { en: 'EM', 'zh-Hant': '電磁', 'zh-Hans': '电磁' },
    title: {
      en: 'Electromagnetism Lab',
      'zh-Hant': '電磁學實驗室',
      'zh-Hans': '电磁学实验室',
    },
    desc: {
      en: 'Electric fields, circuits, domestic wiring, magnetic forces, DC motors, Faraday induction, and transformers.',
      'zh-Hant': '靜電與電場、電路與家居用電、磁力與電動機、法拉第電磁感應與變壓器。',
      'zh-Hans': '静电与电场、电路与家居用电、磁力与电动机、法拉第电磁感应与变压器。',
    },
    url: 'https://yeungwk9090.github.io/em-lab-3d/',
    accent: '#fbbf24',
    accentBg: 'rgba(251, 191, 36, 0.14)',
    equation: 'F = BIL sin θ   ·   ε = −N dΦ/dt',
    badge: {
      en: 'I (+→−) / e⁻ Toggle · Audio',
      'zh-Hant': '傳統電流 / 電子流切換',
      'zh-Hans': '传统电流 / 电子流切换',
    },
    featuredIds: ['faradayLenz', 'dcMotor', 'transformer'],
    icon: `<svg viewBox="0 0 28 28" width="22" height="22" fill="none">
      <defs>
        <linearGradient id="hubEmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="50%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#a78bfa" />
        </linearGradient>
      </defs>
      <ellipse cx="14" cy="14" rx="11" ry="5.5" transform="rotate(-24 14 14)" stroke="#38bdf8" stroke-width="1.35" stroke-opacity="0.82" />
      <ellipse cx="14" cy="14" rx="11" ry="5.5" transform="rotate(24 14 14)" stroke="#a78bfa" stroke-width="1.35" stroke-opacity="0.76" />
      <path d="M15.4 4.2L9.2 14.5h4.6L12.5 23.8l6.3-10.3h-4.6l1.2-9.3z" fill="url(#hubEmGrad)" />
    </svg>`,
  },
  {
    id: 'nuclear',
    unit: {
      en: 'UNIT V · RADIOACTIVITY & NUCLEAR',
      'zh-Hant': '單元五 · 放射現象與核能',
      'zh-Hans': '单元五 · 放射现象与核能',
    },
    short: { en: 'Nuclear', 'zh-Hant': '核物理', 'zh-Hans': '核物理' },
    title: {
      en: 'Radioactivity & Nuclear Lab',
      'zh-Hant': '放射與核能實驗室',
      'zh-Hans': '放射与核能实验室',
    },
    desc: {
      en: 'GM counters, cloud chambers, Rutherford scattering, half-life decay, fission reactors, fusion, and PET scans.',
      'zh-Hant': '蓋革計數器、雲室、盧瑟福散射、半衰期衰變、核裂變發電、聚變與正電子掃描。',
      'zh-Hans': '盖革计数器、云室、卢瑟福散射、半衰期衰变、核裂变发电、聚变与正电子扫描。',
    },
    url: 'https://yeungwk9090.github.io/nuclear-lab-3d/',
    accent: '#facc15',
    accentBg: 'rgba(250, 204, 21, 0.14)',
    equation: 'N = N₀ e^(−λt)   ·   E = Δmc²',
    badge: {
      en: 'MeV / SI · Poisson BG',
      'zh-Hant': 'MeV / SI · 泊松背景噪聲',
      'zh-Hans': 'MeV / SI · 泊松背景噪声',
    },
    featuredIds: ['cloudChamber', 'rutherfordScattering', 'fissionChainReaction'],
    icon: `<svg viewBox="0 0 28 28" width="22" height="22" fill="none">
      <circle cx="14" cy="14" r="11.2" stroke="#34d399" stroke-width="1.4" opacity="0.65" />
      <path d="M14 14 L8.6 4.7 A10.5 10.5 0 0 1 19.4 4.7 Z" fill="#facc15" opacity="0.92" />
      <path d="M14 14 L24.5 14 A10.5 10.5 0 0 1 19.4 23.1 Z" fill="#facc15" opacity="0.92" />
      <path d="M14 14 L8.6 23.1 A10.5 10.5 0 0 1 3.5 14 Z" fill="#facc15" opacity="0.92" />
      <circle cx="14" cy="14" r="3.4" fill="#0b111d" />
      <circle cx="14" cy="14" r="2.0" fill="#38bdf8" />
    </svg>`,
  },
];

export const LAB_MAP = Object.fromEntries(LABS.map((lab) => [lab.id, lab]));

export const QUICK_JUMP_ITEMS = [
  { lab: 'optics', id: 'thinLenses' },
  { lab: 'mechanics', id: 'projectileMotion' },
  { lab: 'waves', id: 'dopplerEffect' },
  { lab: 'em', id: 'faradayLenz' },
  { lab: 'heat', id: 'boylesLaw' },
  { lab: 'nuclear', id: 'cloudChamber' },
];

export const FEATURES = [
  {
    key: 'V',
    color: '#38bdf8',
    title: {
      en: '3D Bench + 2D Schematic',
      'zh-Hant': '3D 實驗台 + 2D 示意圖',
      'zh-Hans': '3D 实验台 + 2D 示意图',
    },
    desc: {
      en: 'Orbit 3D apparatus with draggable handles, or press V to snap to crisp textbook ray, vector, and circuit diagrams.',
      'zh-Hant': '自由旋轉三維儀器並拖曳零件，或按 V 一鍵切換至教科書級二維光路、力圖與電路圖。',
      'zh-Hans': '自由旋转三维仪器并拖拽零件，或按 V 一键切换至教科书级二维光路、力图与电路图。',
    },
  },
  {
    key: 'G',
    color: '#34d399',
    title: {
      en: 'Live Graphs & OLS Fit',
      'zh-Hant': '實時線圖與線性擬合',
      'zh-Hans': '实时线图与线性拟合',
    },
    desc: {
      en: 'Log experimental data points, compute automatic least-squares regression, and export CSV tables or PNG plots.',
      'zh-Hant': '記錄實驗數據點，自動進行最小二乘線性回歸，並匯出 CSV 數據表或 PNG 圖像。',
      'zh-Hans': '记录实验数据点，自动进行最小二乘线性回归，并导出 CSV 数据表或 PNG 图像。',
    },
  },
  {
    key: 'T / Q',
    color: '#a78bfa',
    title: {
      en: 'Theory, Quizzes & Calcs',
      'zh-Hant': '理論指南、測驗與計算',
      'zh-Hans': '理论指南、测验与计算',
    },
    desc: {
      en: 'Every experiment includes KaTeX derivations, simulator-verifiable T/F concept checks, and graded numerical tasks.',
      'zh-Hant': '每個實驗均附 KaTeX 公式推導、可於模擬器驗證的是非概念題及自動評分計算挑戰。',
      'zh-Hans': '每个实验均附 KaTeX 公式推导、可在模拟器验证的是非概念题及自动评分计算挑战。',
    },
  },
  {
    key: 'SYNC',
    color: '#fbbf24',
    title: {
      en: 'Classroom & Deep-Link Ready',
      'zh-Hant': '課堂投影與一鍵直達',
      'zh-Hans': '课堂投影与一键直达',
    },
    desc: {
      en: 'Switch Dark Lab or Bright Projector mode and EN / 繁 / 简 once — preferences carry automatically into every lab.',
      'zh-Hant': '在主頁切換暗黑實驗室／課堂投影模式及三語介面，開啟任何子實驗室均自動同步設定。',
      'zh-Hans': '在主页切换暗黑实验室／课堂投影模式及三语界面，打开任何子实验室均自动同步设置。',
    },
  },
];

export const UI_TEXT = {
  en: {
    pageTitle: 'Physics Lab 3D — Interactive High School Virtual Laboratory Suite',
    brandTitle: 'PHYSICS LAB',
    brandSub: 'Virtual Laboratory Suite',
    navLabs: '6 Laboratories',
    navExplorer: '144 Experiments',
    navFeatures: 'Lab Tools',
    searchShort: 'Search 144…',
    shareBtn: 'Share',
    copiedBtn: 'Copied!',
    themeToProjector: 'Projector',
    themeToDark: 'Dark Lab',
    heroBadge: 'HKDSE · A-Level · IB · AP · Browser-Based 3D Labs',
    heroHeadline: 'Explore All 6 High School Physics Labs in Interactive 3D',
    heroDesc: 'One unified portal to 144 hands-on 3D simulations across Heat & Gases, Mechanics, Waves, Optics, Electromagnetism, and Nuclear Physics — complete with 2D schematics, live data graphs, theory guides, and instant deep links.',
    heroSearchPlaceholder: 'Search all 144 experiments (e.g. Thin Lenses, Doppler, Boyle, Faraday, Half-Life)…',
    explorerSearchPlaceholder: 'Filter by topic, formula, or keyword…',
    cmdPlaceholder: 'Jump to any of the 144 experiments…',
    quickJump: 'Quick jump:',
    statLabs: '3D Labs',
    statExps: 'Simulations',
    statQuiz: 'T/F Checks',
    statCalc: 'Calc Tasks',
    labsEyebrow: 'HKDSE Curriculum Order · Units I – V',
    labsHeading: 'Choose a 3D Physics Laboratory',
    labsHint: 'Hover a lab to preview · Language & projector theme carry over automatically',
    expEyebrow: 'Direct Experiment Launcher',
    expHeading: 'Browse & Deep-Link to All 144 Experiments',
    featEyebrow: 'Shared Across Every Lab',
    featHeading: 'Engineered for Classroom Projection & Self-Study',
    footerNote: 'Aligned with HKDSE · A-Level · IB · AP Physics',
    openLab: 'Open Lab',
    launchExp: 'Launch ↗',
    allLabs: 'All Labs',
    allGroups: 'All Topics',
    featuredLabel: 'Featured experiments:',
    showAllPrefix: 'Show all',
    experimentsUnit: 'experiments',
    showLess: 'Show compact view',
    noMatches: 'No matching experiments found. Try a broader keyword or switch laboratory filters.',
    cmdNav: 'Navigate',
    cmdLaunch: 'Launch experiment',
  },
  'zh-Hant': {
    pageTitle: '物理實驗室 3D — 中學互動三維虛擬實驗平台',
    brandTitle: '物理實驗室',
    brandSub: '三維互動虛擬實驗平台',
    navLabs: '六大實驗室',
    navExplorer: '144 項實驗',
    navFeatures: '教學工具',
    searchShort: '搜尋 144 項…',
    shareBtn: '分享',
    copiedBtn: '已複製！',
    themeToProjector: '投影模式',
    themeToDark: '暗黑實驗室',
    heroBadge: 'HKDSE · A-Level · IB · AP · 瀏覽器即時 3D 模擬',
    heroHeadline: '一站式探索六大中學物理 3D 互動實驗室',
    heroDesc: '整合熱與氣體、力學、波動、光學、電磁學及核物理共 144 個互動三維實驗——支援二維示意圖、實時數據線圖、三語理論指南及一鍵直達實驗連結。',
    heroSearchPlaceholder: '搜尋全部 144 個實驗（例如：薄透鏡、多普勒、波義耳、法拉第、雲室）…',
    explorerSearchPlaceholder: '輸入主題、公式或關鍵字篩選…',
    cmdPlaceholder: '快速跳轉至全部 144 個實驗…',
    quickJump: '熱門直達：',
    statLabs: '3D 實驗室',
    statExps: '互動實驗',
    statQuiz: '是非概念題',
    statCalc: '計算挑戰',
    labsEyebrow: '依 HKDSE 課程單元排序 · 單元一至五',
    labsHeading: '選擇 3D 物理實驗室',
    labsHint: '滑鼠移至卡片可預覽 · 語言與投影模式將自動同步至子網站',
    expEyebrow: '全套實驗快速索引',
    expHeading: '瀏覽並一鍵跳轉至全部 144 項實驗',
    featEyebrow: '全系列統一功能',
    featHeading: '專為課堂投影教學與學生自學打造',
    footerNote: '緊貼 HKDSE · A-Level · IB · AP 物理課程',
    openLab: '進入實驗室',
    launchExp: '開啟實驗 ↗',
    allLabs: '全部實驗室',
    allGroups: '全部課題',
    featuredLabel: '精選直達實驗：',
    showAllPrefix: '展開全部',
    experimentsUnit: '項實驗',
    showLess: '收合清單',
    noMatches: '找不到相符的實驗，請嘗試其他關鍵字或切換實驗室篩選。',
    cmdNav: '上下選擇',
    cmdLaunch: '開啟實驗',
  },
  'zh-Hans': {
    pageTitle: '物理实验室 3D — 中学互动三维虚拟实验平台',
    brandTitle: '物理实验室',
    brandSub: '三维互动虚拟实验平台',
    navLabs: '六大实验室',
    navExplorer: '144 项实验',
    navFeatures: '教学工具',
    searchShort: '搜索 144 项…',
    shareBtn: '分享',
    copiedBtn: '已复制！',
    themeToProjector: '投影模式',
    themeToDark: '暗黑实验室',
    heroBadge: 'HKDSE · A-Level · IB · AP · 浏览器实时 3D 模拟',
    heroHeadline: '一站式探索六大中学物理 3D 互动实验室',
    heroDesc: '整合热与气体、力学、波动、光学、电磁学及核物理共 144 个互动三维实验——支持二维示意图、实时数据线图、三语理论指南及一键直达实验链接。',
    heroSearchPlaceholder: '搜索全部 144 个实验（例如：薄透镜、多普勒、波义耳、法拉第、云室）…',
    explorerSearchPlaceholder: '输入主题、公式或关键字筛选…',
    cmdPlaceholder: '快速跳转至全部 144 个实验…',
    quickJump: '热门直达：',
    statLabs: '3D 实验室',
    statExps: '互动实验',
    statQuiz: '是非概念题',
    statCalc: '计算挑战',
    labsEyebrow: '按 HKDSE 课程单元排序 · 单元一至五',
    labsHeading: '选择 3D 物理实验室',
    labsHint: '鼠标悬停卡片可预览 · 语言与投影模式将自动同步至子网站',
    expEyebrow: '全套实验快速索引',
    expHeading: '浏览并一键跳转至全部 144 项实验',
    featEyebrow: '全系列统一功能',
    featHeading: '专为课堂投影教学与学生自学打造',
    footerNote: '紧贴 HKDSE · A-Level · IB · AP 物理课程',
    openLab: '进入实验室',
    launchExp: '打开实验 ↗',
    allLabs: '全部实验室',
    allGroups: '全部课题',
    featuredLabel: '精选直达实验：',
    showAllPrefix: '展开全部',
    experimentsUnit: '项实验',
    showLess: '收起列表',
    noMatches: '未找到匹配的实验，请尝试其他关键字或切换实验室筛选。',
    cmdNav: '上下选择',
    cmdLaunch: '打开实验',
  },
};
