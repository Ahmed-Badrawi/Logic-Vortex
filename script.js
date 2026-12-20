/* =========================================================================
   VORTEX — SHARED DATABASE & MULTI-PAGE ENGINE
   Supports full HTML Embed Codes (Vimeo, YouTube, etc.) & Direct Video URLs.
   ========================================================================= */

const VORTEX_SERVERS = [
  { id: 'Vortex_russian', region: 'Northern Citadel', ping: '19ms', load: 'Optimal', capacity: '420 TB Free', port: '25 Gbps' },
  { id: 'Vortex_german',  region: 'Central Vault',    ping: '26ms', load: 'Stable',  capacity: '310 TB Free', port: '10 Gbps' },
  { id: 'Vortex_bl',      region: 'Abyssal Edge',     ping: '34ms', load: 'Active',  capacity: '580 TB Free', port: '25 Gbps' }
];

const VORTEX_LIBRARIES = [
  {
    id: 'LIB-01',
    roman: 'I',
    code: 'NOIR-MASTER',
    title: 'Obsidian Noir Cinema Library',
    subtitle: '140 CURATED FILMS • 4K REMUX',
    size: '1.8 TB',
    description: 'Complete archival pack of atmospheric mystery, dark thriller, and neo-noir cinema encoded with lossless audio.',
    checksum: '9a21f48e7b0c...e881a02f',
    files: [
      { title: 'Part 01 — Classic Monochrome Vault (42 Films)', size: '610 GB', url: '#pack-01' },
      { title: 'Part 02 — Modern Nocturnal Thrillers (58 Films)', size: '740 GB', url: '#pack-02' },
      { title: 'Part 03 — Rare Director Cuts (40 Films)', size: '450 GB', url: '#pack-03' }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: 'TAR.ZST Master', size: '1.8 TB', url: '#vortex-ru-lib01' },
      { server: 'Vortex_german',  format: 'Split 50GB ISO', size: '1.8 TB', url: '#vortex-de-lib01' },
      { server: 'Vortex_bl',      format: 'Direct Index',   size: '1.8 TB', url: '#vortex-bl-lib01' }
    ]
  },
  {
    id: 'LIB-02',
    roman: 'II',
    code: 'ANIME-RELICS',
    title: 'Lost Anime Sanctuary Pack',
    subtitle: '65 COMPLETE SERIES • DUAL AUDIO',
    size: '2.4 TB',
    description: 'Preserved dark fantasy, cyberpunk, and psychological anime series with dual audio tracks and lossless ASS subtitles.',
    checksum: '3c90d11a4f72...b019c441',
    files: [
      { title: 'Volume A — 1990s Analog Masters', size: '820 GB', url: '#anime-a' },
      { title: 'Volume B — Dark Fantasy Anthology', size: '980 GB', url: '#anime-b' },
      { title: 'Volume C — OVA & Uncut Films', size: '600 GB', url: '#anime-c' }
    ],
    mirrors: [
      { server: 'Vortex_german',  format: 'HEVC 10-bit', size: '2.4 TB', url: '#vortex-de-lib02' },
      { server: 'Vortex_bl',      format: 'MKV Pack',    size: '2.4 TB', url: '#vortex-bl-lib02' }
    ]
  },
  {
    id: 'LIB-03',
    roman: 'III',
    code: 'CARTOON-CELL',
    title: 'Classical Animation & Cartoon Vault',
    subtitle: '1930–2024 • RESTORED PRINTS',
    size: '940 GB',
    description: 'Hand-drawn theatrical cartoons, gothic stop-motion features, and restored animated classics preserved in raw fidelity.',
    checksum: '77d8a34c1129...f4910e22',
    files: [
      { title: 'Gothic Stop-Motion Collection', size: '310 GB', url: '#toon-1' },
      { title: 'Restored Celluloid Shorts (1935–1980)', size: '630 GB', url: '#toon-2' }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: 'BluRay Remux', size: '940 GB', url: '#vortex-ru-lib03' },
      { server: 'Vortex_bl',      format: 'MP4 Archive',  size: '510 GB', url: '#vortex-bl-lib03' }
    ]
  },
  {
    id: 'LIB-04',
    roman: 'IV',
    code: 'SERIES-CHRONICLE',
    title: 'Midnight Mystery Series Archive',
    subtitle: '28 FULL SEASONS • WEB-DL / BLURAY',
    size: '3.1 TB',
    description: 'Complete multi-season mystery, occult drama, and sci-fi series bundled cleanly by season for bulk extraction.',
    checksum: '11a0bc9823fe...8840ac10',
    files: [
      { title: 'Chronicle Pack I — Nordic & European Mystery', size: '1.5 TB', url: '#series-1' },
      { title: 'Chronicle Pack II — Sci-Fi & Anthology', size: '1.6 TB', url: '#series-2' }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: '4K / 1080p', size: '3.1 TB', url: '#vortex-ru-lib04' },
      { server: 'Vortex_german',  format: '4K / 1080p', size: '3.1 TB', url: '#vortex-de-lib04' }
    ]
  }
];

/* =========================================================================
   MEDIA DATABASE
   You can paste full HTML embed codes inside `embedCode` (or `streamUrl`).
   Use single quotes `'...'` or backticks `` `...` `` around the embed code!
   ========================================================================= */
const VORTEX_MEDIA = [
  {
    id: 'VTX-101',
    category: 'movie',
    title: 'Shadows of the Dead Abyss',
    subtitle: '4K MASTER REMUX • 2025',
    year: 2025,
    quality: '4K',
    size: '14.6 GB',
    sizeNumeric: 14.6,
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'Beneath the frozen North Sea, an isolated excavation rig decodes a transmission older than human civilization.',
    checksum: 'e3b0c44298fc...a495991b',
    // مثال على كود تضمين كامل (Vimeo / YouTube / إلخ) باستخدام علامات ``:
    embedCode: `<div style="padding:56.25% 0 0 0;position:relative;"><iframe src="https://player.vimeo.com/video/1256885870?autopause=0&amp;player_id=0&amp;app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Shadows of the Dead Abyss"></iframe></div><script src="https://player.vimeo.com/api/player.js"></script>`,
    mirrors: [
      { server: 'Vortex_russian', format: 'MKV • 4K HDR10', size: '14.6 GB', url: '#dl-vtx101-ru' },
      { server: 'Vortex_german',  format: 'MKV • 1080p',    size: '5.2 GB',  url: '#dl-vtx101-de' },
      { server: 'Vortex_bl',      format: 'MP4 • 1080p',    size: '3.8 GB',  url: '#dl-vtx101-bl' }
    ]
  },
  {
    id: 'VTX-102',
    category: 'anime',
    title: 'Covenant of Ash: Gate VII',
    subtitle: 'COMPLETE SEASON • 12 EPISODES',
    year: 2024,
    quality: '1080p',
    size: '18.4 GB',
    sizeNumeric: 18.4,
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'In an empire shrouded by crimson ash, an archivist uncovers forbidden server scriptures powered by erased memories.',
    checksum: '4b227777d4dd...f02080a9',
    files: [
      {
        title: 'Episode 01 — The Silent Manuscript',
        size: '1.5 GB',
        embedCode: `<div style="padding:56.25% 0 0 0;position:relative;"><iframe src="https://player.vimeo.com/video/1256885870?autopause=0&amp;player_id=0&amp;app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Episode 01"></iframe></div><script src="https://player.vimeo.com/api/player.js"></script>`,
        url: '#ep01'
      },
      {
        title: 'Episode 02 — Keeper of Embers',
        size: '1.6 GB',
        embedCode: `<iframe width="560" height="315" src="https://www.youtube.com/embed/aqz-KE-bpKQ" title="Episode 02" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`,
        url: '#ep02'
      },
      {
        title: 'Episode 03 — Beyond the Black Wall',
        size: '1.5 GB',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        url: '#ep03'
      }
    ],
    mirrors: [
      { server: 'Vortex_german', format: 'HEVC 10-bit Batch', size: '18.4 GB', url: '#dl-vtx102-de' },
      { server: 'Vortex_bl',     format: 'MP4 Dual-Audio',    size: '11.2 GB', url: '#dl-vtx102-bl' }
    ]
  },
  {
    id: 'VTX-103',
    category: 'series',
    title: 'Family Matters Season 2',
    subtitle: 'SEASON 02 • 8 EPISODES',
    year: 2026,
    quality: '720p',
    size: '10 GB',
    sizeNumeric: 34.2,
    poster: 'https://i.mydramalist.com/PenWk0_4c.jpg',
    backdrop: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'An acoustic forensics specialist restores burned magnetic tapes from a sealed sanatorium, only to hear events yet to occur.',
    checksum: '7902699be42c...5f23879c',
    files: [
      {
        title: 'Episode 1 — Family Matters 2',
        size: '642.1 MB',
        embedCode: `<div style="padding:56.25% 0 0 0;position:relative;"><iframe src="https://player.vimeo.com/video/1256885870?autopause=0&amp;player_id=0&amp;app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="S01E01"></iframe></div><script src="https://player.vimeo.com/api/player.js"></script>`,
        url: 'https://vimeo.com/1256885870?fl=ip&fe=ec&share=copy'
      },
      {
        title: 'Episode 2 — Family Matters 2',
        size: '389.9 MB',
        embedCode: `<div style="padding:75% 0 0 0;position:relative;"><iframe src="https://player.vimeo.com/video/1256899302?autopause=0&amp;player_id=0&amp;app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Family Matters Season 2 Episode 2"></iframe></div><script src="https://player.vimeo.com/api/player.js"></script>`,
        url: 'https://vimeo.com/1256899302?fl=tl&fe=ec&share=copy'
      }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: '4K WEB-DL Pack', size: '34.2 GB', url: '#dl-vtx103-ru' },
      { server: 'Vortex_german',  format: '1080p Pack',     size: '14.0 GB', url: '#dl-vtx103-de' }
    ]
  },
  {
    id: 'VTX-104',
    category: 'cartoon',
    title: 'The Forgotten Clockwork',
    subtitle: 'GOTHIC ANIMATED FEATURE',
    year: 2023,
    quality: '1080p',
    size: '4.8 GB',
    sizeNumeric: 4.8,
    poster: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'A dark classical animation tale of a child who descends beneath a village belltower into a brass metropolis where sleep is harvested.',
    checksum: '2c624232cdd2...217710a4',
    embedCode: `<iframe width="560" height="315" src="https://www.youtube.com/embed/aqz-KE-bpKQ" title="The Forgotten Clockwork" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`,
    mirrors: [
      { server: 'Vortex_bl',     format: 'BluRay MKV', size: '4.8 GB', url: '#dl-vtx104-bl' },
      { server: 'Vortex_german', format: 'MP4 1080p',  size: '2.1 GB', url: '#dl-vtx104-de' }
    ]
  },
  {
    id: 'VTX-105',
    category: 'movie',
    title: 'The Crimson Fog Inn',
    subtitle: 'UNRATED ARCHIVE PRINT',
    year: 2022,
    quality: '1080p',
    size: '7.4 GB',
    sizeNumeric: 7.4,
    poster: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'Seven travelers stranded in an alpine lodge realize at midnight that the road down the mountain no longer exists.',
    checksum: '19581e27de7c...e90311d8',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    mirrors: [
      { server: 'Vortex_russian', format: 'BluRay x264', size: '7.4 GB', url: '#dl-vtx105-ru' },
      { server: 'Vortex_bl',      format: '720p Archive', size: '1.9 GB', url: '#dl-vtx105-bl' }
    ]
  },
  {
    id: 'VTX-106',
    category: 'cartoon',
    title: 'Lanterns of the Hollow',
    subtitle: 'RESTORED SERIES • 24 EPISODES',
    year: 2019,
    quality: '720p',
    size: '9.6 GB',
    sizeNumeric: 9.6,
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'Two wandering siblings carry fading paper lanterns across an endless mist forest seeking the gate back to dawn.',
    checksum: '6b86b273ff34...487012c0',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    mirrors: [
      { server: 'Vortex_german', format: '720p Complete', size: '9.6 GB', url: '#dl-vtx106-de' },
      { server: 'Vortex_bl',     format: '720p Complete', size: '9.6 GB', url: '#dl-vtx106-bl' }
    ]
  }
];

const VORTEX_PLANS = [
  {
    tier: 'TIER I // INITIATE',
    name: 'Wanderer Vault',
    space: '500 GB Dedicated Space',
    price: '$9',
    period: '/ month',
    recommended: false,
    features: ['Hosted on Vortex_bl or Vortex_german', '5 Gbps Encrypted Direct Pulls', 'Private SFTP & WebDAV Access']
  },
  {
    tier: 'TIER II // SANCTUARY',
    name: 'Keeper Monolith',
    space: '3 TB NVMe-Hybrid Space',
    price: '$24',
    period: '/ month',
    recommended: true,
    features: ['Choose Vortex_russian, German, or BL', '10 Gbps Unmetered Tunnel', 'Dual-Mirror Snapshot Protection']
  },
  {
    tier: 'TIER III // SOVEREIGN',
    name: 'Abyssal Cluster',
    space: '15 TB Isolated Partition',
    price: '$68',
    period: '/ month',
    recommended: false,
    features: ['Tri-Node Replication Across All 3 Servers', '25 Gbps Priority Fiber Uplink', 'Zero-Knowledge Hardware Encryption']
  }
];

const VORTEX_FAST_SERVICES = [
  { code: 'PROTOCOL 01', title: 'Zero-Throttle Priority Tunnel', description: 'Bind your IP directly across Vortex_russian & Vortex_german for saturated line speeds.', eta: 'Instant (~12s)', price: '$4 / pass' },
  { code: 'PROTOCOL 02', title: 'Cross-Server Mirror Sync', description: 'Replicate any library or film pack between Vortex_russian, Vortex_german, and Vortex_bl.', eta: 'ETA ~3 mins', price: '$6 / sync' },
  { code: 'PROTOCOL 03', title: 'Custom Archive Packager', description: 'Bundle multiple seasons or movies into a single checksum-verified .TAR/.ZIP download.', eta: 'ETA ~5 mins', price: '$3 / bundle' },
  { code: 'PROTOCOL 04', title: 'Encrypted Cold Snapshot', description: 'Freeze your rented server partition into an air-gapped AES-256 recovery vault.', eta: 'Instant Lock', price: '$8 / snapshot' }
];

/* =========================================================================
   STATE & INITIALIZATION
   ========================================================================= */
const STORAGE_KEY = 'vortex_sanctum_custom_v2';

const state = {
  items: [],
  customItems: [],
  category: 'all',
  quality: 'all',
  sort: 'default',
  search: '',
  activeServer: VORTEX_SERVERS[0].id,
  roamMode: false,
  attunedBeacons: new Set(),
  activeInlineItem: null,
  activeEpisodeIdx: 0,
  pendingLease: null
};

const els = {
  page: document.body.dataset.page || 'home',
  header: document.getElementById('vaultHeader'),
  serverNodes: document.getElementById('serverNodes'),
  archiveCounter: document.getElementById('archiveCounter'),
  activeServerDisplay: document.getElementById('activeServerDisplay'),
  vaultGrid: document.getElementById('vaultGrid'),
  emptyState: document.getElementById('emptyState'),
  currentCategoryTitle: document.getElementById('currentCategoryTitle'),
  catTabs: document.querySelectorAll('.cat-tab'),
  searchInput: document.getElementById('searchInput'),
  qualityFilter: document.getElementById('qualityFilter'),
  sortFilter: document.getElementById('sortFilter'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),

  // Inline Screening & File Sanctuary
  inlineSanctuary: document.getElementById('inlineSanctuary'),
  closeInlineBtn: document.getElementById('closeInlineBtn'),
  inlineCode: document.getElementById('inlineCode'),
  inlineType: document.getElementById('inlineType'),
  inlineYear: document.getElementById('inlineYear'),
  inlineQuality: document.getElementById('inlineQuality'),
  inlineSize: document.getElementById('inlineSize'),
  inlinePlayerCurtain: document.getElementById('inlinePlayerCurtain'),
  inlinePosterBackdrop: document.getElementById('inlinePosterBackdrop'),
  inlinePlayBtn: document.getElementById('inlinePlayBtn'),
  inlineVideoMount: document.getElementById('inlineVideoMount'),
  inlineTitle: document.getElementById('inlineTitle'),
  inlineSubtitle: document.getElementById('inlineSubtitle'),
  inlineDesc: document.getElementById('inlineDesc'),
  inlineChecksum: document.getElementById('inlineChecksum'),
  inlineActiveGate: document.getElementById('inlineActiveGate'),
  inlineEpisodesBlock: document.getElementById('inlineEpisodesBlock'),
  inlineEpisodesCount: document.getElementById('inlineEpisodesCount'),
  inlineEpisodesList: document.getElementById('inlineEpisodesList'),
  inlineMirrorsList: document.getElementById('inlineMirrorsList'),

  // World Canvas
  worldCanvas: document.getElementById('worldCanvas'),
  worldHeroContent: document.getElementById('worldHeroContent'),
  toggleRoamBtn: document.getElementById('toggleRoamBtn'),
  roamBtnText: document.getElementById('roamBtnText'),
  focusRoamHintBtn: document.getElementById('focusRoamHintBtn'),
  realmIndicator: document.getElementById('realmIndicator'),
  coordReadout: document.getElementById('coordReadout'),
  relicCounter: document.getElementById('relicCounter'),
  beaconPrompt: document.getElementById('beaconPrompt'),
  beaconPromptType: document.getElementById('beaconPromptType'),
  beaconPromptTitle: document.getElementById('beaconPromptTitle'),
  beaconPromptDesc: document.getElementById('beaconPromptDesc'),
  beaconActionBtn: document.getElementById('beaconActionBtn'),

  // Libraries Page
  libraryLedger: document.getElementById('libraryLedger'),
  libraryCountLabel: document.getElementById('libraryCountLabel'),

  // Servers Page
  monolithsGrid: document.getElementById('monolithsGrid'),
  plansGrid: document.getElementById('plansGrid'),
  rentalServerSelect: document.getElementById('rentalServerSelect'),
  rentalDurationSelect: document.getElementById('rentalDurationSelect'),
  rentalTierSelect: document.getElementById('rentalTierSelect'),
  storageSlider: document.getElementById('storageSlider'),
  storageValueDisplay: document.getElementById('storageValueDisplay'),
  customPriceDisplay: document.getElementById('customPriceDisplay'),
  customSpecsSummary: document.getElementById('customSpecsSummary'),
  reserveCustomBtn: document.getElementById('reserveCustomBtn'),
  inlineContract: document.getElementById('inlineContract'),
  inlineContractBody: document.getElementById('inlineContractBody'),
  closeInlineContract: document.getElementById('closeInlineContract'),
  confirmInlineContractBtn: document.getElementById('confirmInlineContractBtn'),
  servicesGrid: document.getElementById('servicesGrid'),

  // Forge Page (upload.html)
  forgeForm: document.getElementById('forgeForm'),
  forgeDropZone: document.getElementById('forgeDropZone'),
  forgeFileInput: document.getElementById('forgeFileInput'),
  browseFileBtn: document.getElementById('browseFileBtn'),
  fgServer: document.getElementById('fgServer'),
  fgCopyJsonBtn: document.getElementById('fgCopyJsonBtn'),
  customDeployedList: document.getElementById('customDeployedList'),
  clearCustomBtn: document.getElementById('clearCustomBtn'),

  vaultToast: document.getElementById('vaultToast')
};

function initVortex() {
  loadItems();

  if (els.serverNodes) renderServerNodes();

  if (els.page === 'home') {
    initOpenWorldCanvas();
    renderMediaGrid();
    bindHomeEvents();
  }

  if (els.page === 'libraries') {
    renderLibraryLedger();
  }

  if (els.page === 'servers') {
    renderMonoliths();
    renderPlans();
    populateServerSelect(els.rentalServerSelect);
    updateCustomRentalCalculator();
    renderFastServices();
    bindServersEvents();
  }

  if (els.page === 'upload') {
    populateServerSelect(els.fgServer);
    renderCustomDeployedList();
    bindForgeEvents();
  }

  window.addEventListener('scroll', () => {
    if (els.header) els.header.classList.toggle('scrolled', window.scrollY > 30);
  });
}

function loadItems() {
  let custom = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) custom = JSON.parse(raw);
  } catch (_) {}
  state.customItems = custom;
  state.items = [...custom, ...VORTEX_MEDIA];
}

/* =========================================================================
   SHARED TELEMETRY BAR
   ========================================================================= */
function renderServerNodes() {
  els.serverNodes.innerHTML = '';
  VORTEX_SERVERS.forEach(srv => {
    const btn = document.createElement('button');
    btn.className = `node-chip ${srv.id === state.activeServer ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="node-name">${escapeHtml(srv.id)}</span>
      <span class="node-ping">${srv.ping} • ${srv.load}</span>
    `;
    btn.addEventListener('click', () => {
      state.activeServer = srv.id;
      renderServerNodes();
      if (els.activeServerDisplay) els.activeServerDisplay.textContent = `Routed via ${srv.id}`;
      if (els.inlineActiveGate) els.inlineActiveGate.textContent = srv.id;
      showToast(`Active mirror gate switched to ${srv.id}`);
    });
    els.serverNodes.appendChild(btn);
  });
}

function populateServerSelect(selectEl) {
  if (!selectEl) return;
  selectEl.innerHTML = '';
  VORTEX_SERVERS.forEach(srv => {
    const opt = document.createElement('option');
    opt.value = srv.id;
    opt.textContent = `${srv.id} (${srv.region} • ${srv.ping})`;
    selectEl.appendChild(opt);
  });
}

/* =========================================================================
   HOME PAGE: MEDIA ARCHIVE + IN-PAGE VIDEO & FILE VAULT
   ========================================================================= */
const CATEGORY_TITLES = {
  all: 'The Complete Archive',
  movie: 'Cinema Vault',
  series: 'Episodic Series',
  anime: 'Anime Sanctuary',
  cartoon: 'Classical Animation & Cartoons'
};

function getFilteredMedia() {
  const q = state.search.trim().toLowerCase();
  const list = state.items.filter(item => {
    const matchCat = state.category === 'all' || item.category === state.category;
    const matchQual = state.quality === 'all' || item.quality === state.quality;
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
      item.id.toLowerCase().includes(q);
    return matchCat && matchQual && matchQ;
  });

  if (state.sort === 'year-desc') list.sort((a, b) => (b.year || 0) - (a.year || 0));
  if (state.sort === 'size-desc') list.sort((a, b) => (b.sizeNumeric || 0) - (a.sizeNumeric || 0));
  return list;
}

function renderMediaGrid() {
  const items = getFilteredMedia();
  els.vaultGrid.innerHTML = '';
  els.currentCategoryTitle.textContent = CATEGORY_TITLES[state.category] || 'Archive';
  if (els.archiveCounter) els.archiveCounter.textContent = `${items.length} Archives Indexed`;

  if (items.length === 0) {
    els.emptyState.classList.remove('hidden');
    return;
  }
  els.emptyState.classList.add('hidden');

  const fallbackSvg = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
      <rect width="400" height="600" fill="#101014"/>
      <circle cx="200" cy="270" r="64" fill="none" stroke="#881821" stroke-width="1.5"/>
      <text x="200" y="278" fill="#bb9756" font-family="serif" font-size="22" text-anchor="middle">VORTEX</text>
    </svg>
  `);

  const frag = document.createDocumentFragment();
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'artifact-card';
    card.tabIndex = 0;

    card.innerHTML = `
      <div class="poster-frame">
        <div class="card-badges">
          <span class="badge-cat">${escapeHtml(item.category)}</span>
          <span class="badge-qual">${escapeHtml(item.quality)}</span>
        </div>
        <img src="${item.poster || ''}" alt="${escapeHtml(item.title)}" loading="lazy"
             onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,${fallbackSvg}'" />
        <div class="poster-hover-overlay">
          <span class="hover-code">${escapeHtml(item.id)}</span>
          <div class="hover-action-row">
            <span>Watch &amp; Pull Files</span>
            <span>✦</span>
          </div>
        </div>
      </div>
      <div class="card-info">
        <h3 class="card-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</h3>
        <div class="card-sub">
          <span>${item.year}</span>
          <span class="card-size">${escapeHtml(item.size)}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openInlineSanctuary(item));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openInlineSanctuary(item);
      }
    });
    frag.appendChild(card);
  });

  els.vaultGrid.appendChild(frag);
}

function openInlineSanctuary(item) {
  state.activeInlineItem = item;
  state.activeEpisodeIdx = 0;

  resetInlineVideo();

  els.inlineCode.textContent = item.id;
  els.inlineType.textContent = item.category;
  els.inlineYear.textContent = item.year;
  els.inlineQuality.textContent = item.quality;
  els.inlineSize.textContent = item.size;
  els.inlinePosterBackdrop.src = item.backdrop || item.poster || '';
  els.inlineTitle.textContent = item.title;
  els.inlineSubtitle.textContent = item.subtitle || 'ARCHIVAL EDITION';
  els.inlineDesc.textContent = item.synopsis || '';
  els.inlineChecksum.textContent = `SHA256: ${item.checksum || 'a4f9...e04b'}`;
  els.inlineActiveGate.textContent = state.activeServer;

  // Render Episodes / Files inside the same page
  if (item.files && item.files.length > 0) {
    els.inlineEpisodesBlock.classList.remove('hidden');
    els.inlineEpisodesCount.textContent = `${item.files.length} Files`;
    renderInlineEpisodes(item);
  } else {
    els.inlineEpisodesBlock.classList.add('hidden');
  }

  // Render Server Download Mirrors inside the same page
  els.inlineMirrorsList.innerHTML = '';
  const mirrors = item.mirrors && item.mirrors.length
    ? item.mirrors
    : [{ server: state.activeServer, format: item.quality, size: item.size, url: '#' }];

  mirrors.forEach(m => {
    const a = document.createElement('a');
    a.className = 'mirror-card';
    a.href = m.url || '#';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('download', '');
    a.innerHTML = `
      <div class="mirror-info">
        <strong>${escapeHtml(m.server)}</strong>
        <span>${escapeHtml(m.format)} • ${escapeHtml(m.size)}</span>
      </div>
      <span class="mirror-dl-tag">Download ⬇</span>
    `;
    a.addEventListener('click', e => {
      if ((m.url || '').startsWith('#')) e.preventDefault();
      showToast(`Extracting file from ${m.server}...`);
    });
    els.inlineMirrorsList.appendChild(a);
  });

  els.inlineSanctuary.classList.remove('hidden');
  els.inlineSanctuary.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderInlineEpisodes(item) {
  els.inlineEpisodesList.innerHTML = '';
  item.files.forEach((ep, idx) => {
    const row = document.createElement('div');
    row.className = `inline-ep-row ${idx === state.activeEpisodeIdx ? 'active' : ''}`;
    row.innerHTML = `
      <button type="button" class="ep-play-btn">
        ${escapeHtml(ep.title)}
        <span>${escapeHtml(ep.size || '')} • Click to Watch In-Page</span>
      </button>
      <a href="${ep.url || '#'}" class="ep-dl-link" download>⬇ Pull</a>
    `;

    row.querySelector('.ep-play-btn').addEventListener('click', () => {
      state.activeEpisodeIdx = idx;
      renderInlineEpisodes(item);
      playInlineStream();
    });

    row.querySelector('.ep-dl-link').addEventListener('click', e => {
      if ((ep.url || '').startsWith('#')) e.preventDefault();
      showToast(`Downloading ${ep.title} via ${state.activeServer}...`);
    });

    els.inlineEpisodesList.appendChild(row);
  });
}

function resetInlineVideo() {
  els.inlineVideoMount.innerHTML = '';
  els.inlineVideoMount.classList.add('hidden');
  els.inlinePlayerCurtain.classList.remove('hidden');
}

/* =========================================================================
   UNIVERSAL EMBED CODE & VIDEO PLAYER RENDERER
   Handles:
   1. Full HTML Embed Code (e.g. Vimeo <div><iframe>...</div><script>...</script>, YouTube <iframe>)
   2. Direct Video Files (.mp4, .webm, .mkv)
   3. Plain Embed URLs (https://player.vimeo.com/video/...)
   ========================================================================= */
function playInlineStream() {
  const item = state.activeInlineItem;
  if (!item) return;

  const ep = item.files && item.files[state.activeEpisodeIdx];
  const rawSource = (
    (ep && (ep.embedCode || ep.streamUrl)) ||
    item.embedCode ||
    item.streamUrl ||
    ''
  ).trim();

  if (!rawSource) {
    showToast('No embed code or video link attached to this archive yet.');
    return;
  }

  els.inlinePlayerCurtain.classList.add('hidden');
  els.inlineVideoMount.classList.remove('hidden');
  els.inlineVideoMount.innerHTML = '';

  const isHtmlEmbed = /<(iframe|video|div|embed|object|blockquote)\b/i.test(rawSource);

  if (isHtmlEmbed) {
    mountHtmlEmbedCode(rawSource, els.inlineVideoMount);
  } else if (/\.(mp4|webm|ogg|mkv)(\?.*)?$/i.test(rawSource)) {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = rawSource;
    els.inlineVideoMount.appendChild(video);
  } else {
    const iframe = document.createElement('iframe');
    iframe.src = rawSource;
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    els.inlineVideoMount.appendChild(iframe);
  }
}

function mountHtmlEmbedCode(htmlString, container) {
  const temp = document.createElement('div');
  temp.innerHTML = htmlString;

  // استخراج وسوم <script> لأن innerHTML لا يشغلها تلقائياً
  const scripts = Array.from(temp.querySelectorAll('script'));
  scripts.forEach(s => s.parentNode.removeChild(s));

  // إدراج عناصر الفيديو (مثل div و iframe) داخل المشغل
  while (temp.firstChild) {
    const node = temp.firstChild;
    container.appendChild(node);
  }

  // ضمان امتلاء أي iframe غير موضوع داخل حاوية نسبية (مثل أكواد يوتيوب المباشرة)
  container.querySelectorAll('iframe').forEach(frame => {
    if (frame.style.position !== 'absolute') {
      frame.style.width = '100%';
      frame.style.height = '100%';
      frame.removeAttribute('width');
      frame.removeAttribute('height');
    }
  });

  // تحميل وتشغيل السكريبتات المرفقة (مثل player.vimeo.com/api/player.js) بدون تكرار
  scripts.forEach(oldScript => {
    const src = oldScript.getAttribute('src');
    if (src) {
      const alreadyLoaded = document.querySelector(`script[src="${src}"]`);
      if (alreadyLoaded) return;
    }

    const newScript = document.createElement('script');
    Array.from(oldScript.attributes).forEach(attr => {
      newScript.setAttribute(attr.name, attr.value);
    });
    if (!src && oldScript.textContent) {
      newScript.textContent = oldScript.textContent;
    }
    document.body.appendChild(newScript);
  });
}

function bindHomeEvents() {
  els.closeInlineBtn.addEventListener('click', () => {
    resetInlineVideo();
    els.inlineSanctuary.classList.add('hidden');
  });

  els.inlinePlayBtn.addEventListener('click', playInlineStream);

  els.catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      els.catTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.category = tab.dataset.category;
      renderMediaGrid();
    });
  });

  els.searchInput.addEventListener('input', e => {
    state.search = e.target.value;
    renderMediaGrid();
  });

  els.qualityFilter.addEventListener('change', e => {
    state.quality = e.target.value;
    renderMediaGrid();
  });

  els.sortFilter.addEventListener('change', e => {
    state.sort = e.target.value;
    renderMediaGrid();
  });

  els.clearFiltersBtn.addEventListener('click', () => {
    state.category = 'all';
    state.quality = 'all';
    state.sort = 'default';
    state.search = '';
    els.searchInput.value = '';
    els.qualityFilter.value = 'all';
    els.sortFilter.value = 'default';
    els.catTabs.forEach(t => t.classList.toggle('active', t.dataset.category === 'all'));
    renderMediaGrid();
  });
}

/* =========================================================================
   LIBRARIES PAGE: EXPANDABLE ARCHIVAL LEDGER
   ========================================================================= */
function renderLibraryLedger() {
  els.libraryLedger.innerHTML = '';
  if (els.libraryCountLabel) els.libraryCountLabel.textContent = `${VORTEX_LIBRARIES.length} Libraries Indexed`;

  VORTEX_LIBRARIES.forEach((lib, idx) => {
    const entry = document.createElement('div');
    entry.className = 'ledger-entry';

    entry.innerHTML = `
      <div class="ledger-summary">
        <div class="ledger-num">${lib.roman}</div>
        <div class="ledger-title-col">
          <h3>${escapeHtml(lib.title)}</h3>
          <span>${escapeHtml(lib.code)} • ${escapeHtml(lib.subtitle)}</span>
        </div>
        <div class="ledger-desc-col">${escapeHtml(lib.description)}</div>
        <div class="ledger-size-col">${escapeHtml(lib.size)}</div>
        <div class="ledger-toggle-col">${idx === 0 ? 'Collapse −' : 'Expand Manifest +'}</div>
      </div>

      <div class="ledger-drawer ${idx === 0 ? '' : 'hidden'}">
        <div class="ledger-files-list">
          <div class="block-label"><span>PACK VOLUMES</span><span>SHA256: ${escapeHtml(lib.checksum)}</span></div>
          ${lib.files.map(f => `
            <a href="${f.url}" class="ledger-file-item" download>
              <strong>${escapeHtml(f.title)}</strong>
              <span>${escapeHtml(f.size)} ⬇</span>
            </a>
          `).join('')}
        </div>
        <div class="inline-mirrors-list">
          <div class="block-label"><span>SERVER MIRRORS</span><span>Direct Bulk Pull</span></div>
          ${lib.mirrors.map(m => `
            <a href="${m.url}" class="mirror-card" download>
              <div class="mirror-info">
                <strong>${escapeHtml(m.server)}</strong>
                <span>${escapeHtml(m.format)} • ${escapeHtml(m.size)}</span>
              </div>
              <span class="mirror-dl-tag">Pull Pack ⬇</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;

    const summary = entry.querySelector('.ledger-summary');
    const drawer = entry.querySelector('.ledger-drawer');
    const toggleLabel = entry.querySelector('.ledger-toggle-col');

    summary.addEventListener('click', () => {
      const isHidden = drawer.classList.toggle('hidden');
      toggleLabel.textContent = isHidden ? 'Expand Manifest +' : 'Collapse −';
    });

    entry.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', e => {
        if (a.getAttribute('href').startsWith('#')) e.preventDefault();
        showToast(`Initiating bulk transfer from ${state.activeServer}...`);
      });
    });

    els.libraryLedger.appendChild(entry);
  });
}

/* =========================================================================
   SERVERS PAGE: MONOLITHS, STORAGE LEASING & EXPRESS CONDUITS
   ========================================================================= */
function renderMonoliths() {
  els.monolithsGrid.innerHTML = '';
  VORTEX_SERVERS.forEach(srv => {
    const slab = document.createElement('div');
    slab.className = 'monolith-slab';
    slab.innerHTML = `
      <span class="mono-tag">${escapeHtml(srv.region.toUpperCase())}</span>
      <h3>${escapeHtml(srv.id)}</h3>
      <div class="monolith-stats">
        <div><span>LATENCY</span>${srv.ping}</div>
        <div><span>STATUS</span>${srv.load}</div>
        <div><span>AVAILABLE</span>${srv.capacity}</div>
        <div><span>UPLINK</span>${srv.port}</div>
      </div>
    `;
    els.monolithsGrid.appendChild(slab);
  });
}

function renderPlans() {
  els.plansGrid.innerHTML = '';
  VORTEX_PLANS.forEach(plan => {
    const card = document.createElement('article');
    card.className = `plan-card ${plan.recommended ? 'recommended' : ''}`;
    card.innerHTML = `
      <div>
        <span class="mono-tag">${escapeHtml(plan.tier)}</span>
        <h3 class="plan-name">${escapeHtml(plan.name)}</h3>
        <p class="plan-space">${escapeHtml(plan.space)}</p>
        <div class="plan-price">${escapeHtml(plan.price)} <span>${escapeHtml(plan.period)}</span></div>
        <ul class="plan-features">
          ${plan.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>
      <button class="btn-primary-crimson btn-sm">Lease ${escapeHtml(plan.name)}</button>
    `;

    card.querySelector('button').addEventListener('click', () => {
      showInlineContract({
        host: state.activeServer,
        space: plan.space,
        term: 'Monthly Recurring',
        protection: 'Sanctum AES-256 Standard',
        total: `${plan.price} ${plan.period}`
      });
    });

    els.plansGrid.appendChild(card);
  });
}

function updateCustomRentalCalculator() {
  const tb = Number(els.storageSlider.value);
  const server = els.rentalServerSelect.value || state.activeServer;
  const durOpt = els.rentalDurationSelect.selectedOptions[0];
  const months = Number(durOpt.value);
  const discount = Number(durOpt.dataset.discount || 1);
  const tierMult = Number(els.rentalTierSelect.value);

  const monthly = (6 + tb * 4.5 * tierMult) * discount;
  const total = monthly * months;

  els.storageValueDisplay.textContent = `${tb} TB`;
  els.customPriceDisplay.textContent = `$${monthly.toFixed(2)} / mo`;
  els.customSpecsSummary.textContent = `Monolith: ${server} • ${tb} TB • ${months} Month(s) • Total: $${total.toFixed(2)}`;

  state.pendingLease = {
    host: server,
    space: `${tb} TB Isolated Partition`,
    term: `${months} Month(s)`,
    protection: els.rentalTierSelect.selectedOptions[0].textContent,
    total: `$${total.toFixed(2)} ($${monthly.toFixed(2)}/mo)`
  };
}

function showInlineContract(data) {
  els.inlineContractBody.innerHTML = `
    <div class="lease-row"><span>Host Server</span><strong>${escapeHtml(data.host)}</strong></div>
    <div class="lease-row"><span>Allocated Space</span><strong>${escapeHtml(data.space)}</strong></div>
    <div class="lease-row"><span>Term / Delivery</span><strong>${escapeHtml(data.term)}</strong></div>
    <div class="lease-row"><span>Protection</span><strong>${escapeHtml(data.protection)}</strong></div>
    <div class="lease-row"><span>Total Cost</span><strong>${escapeHtml(data.total)}</strong></div>
  `;
  els.inlineContract.classList.remove('hidden');
  els.inlineContract.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderFastServices() {
  els.servicesGrid.innerHTML = '';
  VORTEX_FAST_SERVICES.forEach(srv => {
    const row = document.createElement('div');
    row.className = 'service-ledger-row';
    row.innerHTML = `
      <span class="mono-tag">${escapeHtml(srv.code)}</span>
      <h3>${escapeHtml(srv.title)}</h3>
      <p>${escapeHtml(srv.description)}</p>
      <span class="service-eta">● ${escapeHtml(srv.eta)}</span>
      <button class="btn-secondary-brass">${escapeHtml(srv.price)} • Dispatch</button>
    `;
    row.querySelector('button').addEventListener('click', () => {
      showInlineContract({
        host: state.activeServer,
        space: srv.title,
        term: srv.eta,
        protection: 'Express Protocol Pass',
        total: srv.price
      });
    });
    els.servicesGrid.appendChild(row);
  });
}

function bindServersEvents() {
  [els.rentalServerSelect, els.rentalDurationSelect, els.rentalTierSelect, els.storageSlider].forEach(el => {
    el.addEventListener('input', updateCustomRentalCalculator);
  });
  els.reserveCustomBtn.addEventListener('click', () => {
    if (state.pendingLease) showInlineContract(state.pendingLease);
  });
  els.closeInlineContract.addEventListener('click', () => {
    els.inlineContract.classList.add('hidden');
  });
  els.confirmInlineContractBtn.addEventListener('click', () => {
    const token = 'VTX-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    els.inlineContract.classList.add('hidden');
    showToast(`Sanctuary Partition Token Minted: ${token}`);
  });
}

/* =========================================================================
   THE FORGE (upload.html) — DEPLOYMENT STUDIO (Supports Embed Codes!)
   ========================================================================= */
function bindForgeEvents() {
  const titleIn = document.getElementById('fgTitle');
  const catIn = document.getElementById('fgCategory');
  const yearIn = document.getElementById('fgYear');
  const qualIn = document.getElementById('fgQuality');
  const posterIn = document.getElementById('fgPoster');
  const sizeIn = document.getElementById('fgSize');
  const streamIn = document.getElementById('fgStream');

  // تحويل حقل الفيديو تلقائياً ليقبل لصق أكواد التضمين <div...><iframe...> أو الروابط
  if (streamIn) {
    streamIn.type = 'text';
    streamIn.placeholder = 'Paste Vimeo/YouTube Embed Code (<div><iframe>...) or Video URL';
  }

  const updatePreview = () => {
    document.getElementById('prevTitle').textContent = titleIn.value.trim() || 'Untitled Archive';
    document.getElementById('prevCat').textContent = catIn.value;
    document.getElementById('prevQual').textContent = qualIn.value;
    document.getElementById('prevYear').textContent = yearIn.value || '2026';
    document.getElementById('prevSize').textContent = sizeIn.value.trim() || '—';
    if (posterIn.value.trim()) {
      document.getElementById('prevPosterImg').src = posterIn.value.trim();
    }
  };

  [titleIn, catIn, yearIn, qualIn, posterIn, sizeIn].forEach(el => el.addEventListener('input', updatePreview));

  // Local File Inspector (Drag & Drop)
  els.browseFileBtn.addEventListener('click', () => els.forgeFileInput.click());
  els.forgeFileInput.addEventListener('change', e => {
    if (e.target.files[0]) inspectLocalFile(e.target.files[0]);
  });

  ['dragenter', 'dragover'].forEach(ev => {
    els.forgeDropZone.addEventListener(ev, e => {
      e.preventDefault();
      els.forgeDropZone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach(ev => {
    els.forgeDropZone.addEventListener(ev, e => {
      e.preventDefault();
      els.forgeDropZone.classList.remove('dragover');
    });
  });
  els.forgeDropZone.addEventListener('drop', e => {
    if (e.dataTransfer.files[0]) inspectLocalFile(e.dataTransfer.files[0]);
  });

  function inspectLocalFile(file) {
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[._-]+/g, ' ');
    const mb = file.size / (1024 * 1024);
    const sizeText = mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
    if (!titleIn.value.trim()) titleIn.value = cleanName;
    sizeIn.value = sizeText;
    updatePreview();
    showToast(`Inspected "${file.name}" (${sizeText})`);
  }

  function buildForgePayload() {
    const title = titleIn.value.trim() || 'Untitled Archive';
    const sub = document.getElementById('fgSub').value.trim();
    const category = catIn.value;
    const year = Number(yearIn.value) || 2026;
    const quality = qualIn.value;
    const poster = posterIn.value.trim() || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80';
    const size = sizeIn.value.trim() || '4.2 GB';
    const rawVideoInput = streamIn.value.trim();
    const isEmbed = /<(iframe|video|div|embed|object|blockquote)\b/i.test(rawVideoInput);
    const server = els.fgServer.value || VORTEX_SERVERS[0].id;
    const dlUrl = document.getElementById('fgDownload').value.trim() || (!isEmbed ? rawVideoInput : '#');
    const synopsis = document.getElementById('fgDesc').value.trim() || 'Engraved into the VORTEX Sanctuary via The Forge.';

    return {
      id: `VTX-${state.items.length + 101}`,
      category,
      title,
      subtitle: sub ? sub.toUpperCase() : `${quality} ARCHIVE`,
      year,
      quality,
      size,
      sizeNumeric: parseFloat(size) || 4.0,
      poster,
      backdrop: poster,
      synopsis,
      checksum: 'f91c20b4e7d2...1108a3bc',
      embedCode: isEmbed ? rawVideoInput : '',
      streamUrl: !isEmbed ? rawVideoInput : '',
      mirrors: [
        { server, format: `${quality} Master`, size, url: dlUrl }
      ]
    };
  }

  els.forgeForm.addEventListener('submit', e => {
    e.preventDefault();
    const payload = buildForgePayload();
    state.customItems.unshift(payload);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.customItems));
    state.items.unshift(payload);
    renderCustomDeployedList();
    els.forgeForm.reset();
    updatePreview();
    showToast(`Published "${payload.title}"! View it now in Realms & Archive.`);
  });

  els.fgCopyJsonBtn.addEventListener('click', () => {
    const json = JSON.stringify(buildForgePayload(), null, 2);
    navigator.clipboard?.writeText(json).then(() => {
      showToast('JSON copied! Paste into VORTEX_MEDIA inside script.js.');
    });
  });

  els.clearCustomBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state.customItems = [];
    loadItems();
    renderCustomDeployedList();
    showToast('Cleared local Forge entries.');
  });
}

function renderCustomDeployedList() {
  if (!els.customDeployedList) return;
  els.customDeployedList.innerHTML = '';
  if (state.customItems.length === 0) {
    els.customDeployedList.innerHTML = '<p style="font-size:0.8rem;color:var(--ink-muted)">No custom files deployed yet.</p>';
    return;
  }
  state.customItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'deployed-item';
    div.innerHTML = `<strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.size)}</span>`;
    els.customDeployedList.appendChild(div);
  });
}

/* =========================================================================
   SKY-INSPIRED OPEN WORLD CANVAS (Clouds, Temple Ruins & Winged Cape Spirit)
   ========================================================================= */
function initOpenWorldCanvas() {
  const canvas = els.worldCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  const worldW = 2400;
  const worldH = 1200;

  const spirit = {
    x: 920,
    y: 490,
    vx: 0,
    vy: 0,
    targetX: null,
    targetY: null,
    capePoints: Array.from({ length: 12 }, () => ({ x: 920, y: 490 }))
  };

  const keys = {};
  let camX = 380;
  let camY = 180;
  let activeBeacon = null;

  const clouds = Array.from({ length: 16 }, (_, i) => ({
    x: Math.random() * worldW,
    y: 360 + (i % 5) * 110 + Math.random() * 50,
    w: 260 + Math.random() * 280,
    h: 55 + Math.random() * 45,
    speed: 0.14 + Math.random() * 0.22,
    alpha: 0.04 + Math.random() * 0.06
  }));

  const motes = Array.from({ length: 140 }, () => ({
    x: Math.random() * worldW,
    y: Math.random() * worldH,
    r: Math.random() * 1.9 + 0.5,
    vy: -(Math.random() * 0.22 + 0.04),
    phase: Math.random() * Math.PI * 2,
    crimson: Math.random() > 0.8
  }));

  const ruins = [
    { x: 420, y: 690, pillars: 4, w: 90, h: 120 },
    { x: 1080, y: 640, pillars: 3, w: 76, h: 140 },
    { x: 1710, y: 680, pillars: 5, w: 110, h: 115 }
  ];

  const beacons = [
    {
      id: 'b-ru', x: 470, y: 410, type: 'NORTHERN MONOLITH', title: 'Vortex_russian',
      desc: 'Primary high-speed archive gate. Commune to route downloads here.',
      action: 'Route via Vortex_russian [E]',
      run: () => { state.activeServer = 'Vortex_russian'; renderServerNodes(); showToast('Routed through Vortex_russian'); }
    },
    {
      id: 'b-de', x: 1120, y: 330, type: 'CENTRAL MONOLITH', title: 'Vortex_german',
      desc: 'Balanced obsidian vault. Commune to route downloads here.',
      action: 'Route via Vortex_german [E]',
      run: () => { state.activeServer = 'Vortex_german'; renderServerNodes(); showToast('Routed through Vortex_german'); }
    },
    {
      id: 'b-bl', x: 1760, y: 420, type: 'ABYSSAL MONOLITH', title: 'Vortex_bl',
      desc: 'Deep archive edge mirror. Commune to route downloads here.',
      action: 'Route via Vortex_bl [E]',
      run: () => { state.activeServer = 'Vortex_bl'; renderServerNodes(); showToast('Routed through Vortex_bl'); }
    },
    {
      id: 'b-lib', x: 760, y: 620, type: 'REALM GATEWAY', title: 'Grand Libraries',
      desc: 'Ascend to the multi-terabyte archival preservation ledgers.',
      action: 'Enter Libraries [E]',
      run: () => { window.location.href = 'libraries.html'; }
    },
    {
      id: 'b-srv', x: 1450, y: 610, type: 'REALM GATEWAY', title: 'Servers & Leasing',
      desc: 'Lease custom server partitions or dispatch express conduits.',
      action: 'Open Leasing [E]',
      run: () => { window.location.href = 'servers.html'; }
    },
    {
      id: 'b-forge', x: 2050, y: 300, type: 'THE FORGE', title: 'Deploy Sanctuary',
      desc: 'Travel to The Forge to upload & engrave new archives.',
      action: 'Enter The Forge [E]',
      run: () => { window.location.href = 'upload.html'; }
    }
  ];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === 'e' && activeBeacon && state.roamMode) activeBeacon.run();
  });
  window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

  els.toggleRoamBtn.addEventListener('click', () => setRoam(!state.roamMode));
  els.focusRoamHintBtn.addEventListener('click', () => setRoam(true));
  els.beaconActionBtn.addEventListener('click', () => { if (activeBeacon) activeBeacon.run(); });

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const wx = e.clientX - rect.left + camX;
    const wy = e.clientY - rect.top + camY;
    const hit = beacons.find(b => Math.hypot(b.x - wx, b.y - wy) < 46);
    spirit.targetX = hit ? hit.x : wx;
    spirit.targetY = hit ? hit.y : wy;
    if (!state.roamMode) setRoam(true);
  });

  function setRoam(val) {
    state.roamMode = val;
    els.toggleRoamBtn.classList.toggle('active', val);
    els.worldHeroContent.classList.toggle('roam-faded', val);
    els.roamBtnText.textContent = val ? 'Flight Active (WASD / Click • Exit)' : 'Awaken Spirit Flight (WASD / Click)';
    els.realmIndicator.textContent = val ? 'SPIRIT FLIGHT // COMMUNE WITH SHRINES' : 'I // THE OBSIDIAN CLOUDSEA';
    if (!val) els.beaconPrompt.classList.add('hidden');
  }

  function update(time) {
    const maxSpeed = 4.8;
    let dx = 0, dy = 0;

    if (state.roamMode) {
      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;

      if (dx !== 0 || dy !== 0) {
        spirit.targetX = null; spirit.targetY = null;
        const len = Math.hypot(dx, dy);
        spirit.vx += (dx / len) * 0.72;
        spirit.vy += (dy / len) * 0.72;
      } else if (spirit.targetX !== null) {
        const tx = spirit.targetX - spirit.x;
        const ty = spirit.targetY - spirit.y;
        const d = Math.hypot(tx, ty);
        if (d > 8) {
          spirit.vx += (tx / d) * 0.58;
          spirit.vy += (ty / d) * 0.58;
        } else {
          spirit.targetX = null; spirit.targetY = null;
        }
      }
    } else {
      spirit.x = 960 + Math.cos(time * 0.00045) * 140;
      spirit.y = 470 + Math.sin(time * 0.00065) * 65;
    }

    spirit.vx *= 0.88;
    spirit.vy *= 0.88;
    const spd = Math.hypot(spirit.vx, spirit.vy);
    if (spd > maxSpeed) {
      spirit.vx = (spirit.vx / spd) * maxSpeed;
      spirit.vy = (spirit.vy / spd) * maxSpeed;
    }
    if (state.roamMode) {
      spirit.x = Math.max(80, Math.min(worldW - 80, spirit.x + spirit.vx));
      spirit.y = Math.max(90, Math.min(worldH - 110, spirit.y + spirit.vy));
    }

    spirit.capePoints[0] = { x: spirit.x, y: spirit.y };
    for (let i = 1; i < spirit.capePoints.length; i++) {
      const prev = spirit.capePoints[i - 1];
      const cur = spirit.capePoints[i];
      cur.x += (prev.x - cur.x) * 0.34;
      cur.y += (prev.y - cur.y + 1.2) * 0.34;
    }

    const targetCamX = Math.max(0, Math.min(worldW - width, spirit.x - width * 0.55));
    const targetCamY = Math.max(0, Math.min(worldH - height, spirit.y - height * 0.5));
    camX += (targetCamX - camX) * 0.055;
    camY += (targetCamY - camY) * 0.055;

    els.coordReadout.textContent = `${String(Math.round(spirit.x)).padStart(4, '0')} : ${String(Math.round(spirit.y)).padStart(4, '0')} • ${Math.round(1800 - spirit.y * 0.4)}m`;

    let near = null;
    beacons.forEach(b => { if (Math.hypot(b.x - spirit.x, b.y - spirit.y) < 95) near = b; });

    if (near !== activeBeacon) {
      activeBeacon = near;
      if (near && state.roamMode) {
        if (!state.attunedBeacons.has(near.id)) {
          state.attunedBeacons.add(near.id);
          els.relicCounter.textContent = `Shrines Lit: ${state.attunedBeacons.size} / ${beacons.length}`;
        }
        els.beaconPromptType.textContent = near.type;
        els.beaconPromptTitle.textContent = near.title;
        els.beaconPromptDesc.textContent = near.desc;
        els.beaconActionBtn.textContent = near.action;
        els.beaconPrompt.classList.remove('hidden');
      } else {
        els.beaconPrompt.classList.add('hidden');
      }
    }
  }

  function drawRidge(factor, baseY, color, amp) {
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let sx = 0; sx <= width + 40; sx += 40) {
      const wx = sx + camX * factor;
      const ry = baseY - camY * (factor * 0.35) + Math.sin(wx * 0.003) * amp + Math.cos(wx * 0.008) * (amp * 0.4);
      ctx.lineTo(sx, ry);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function render(time) {
    update(time);
    ctx.clearRect(0, 0, width, height);

    const moonX = 1420 - camX * 0.22;
    const moonY = 210 - camY * 0.14;
    const halo = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 240);
    halo.addColorStop(0, 'rgba(187, 151, 86, 0.24)');
    halo.addColorStop(0.45, 'rgba(136, 24, 33, 0.08)');
    halo.addColorStop(1, 'rgba(6, 6, 8, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 240, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(moonX, moonY);
    ctx.rotate(time * 0.00008);
    ctx.strokeStyle = 'rgba(187, 151, 86, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, 125, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([4, 9]);
    ctx.beginPath(); ctx.arc(0, 0, 155, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    drawRidge(0.2, height * 0.68, '#0c0b10', 65);
    ruins.forEach(r => {
      const rx = r.x - camX * 0.45;
      const ry = r.y - camY * 0.3;
      ctx.fillStyle = '#09090d';
      for (let p = 0; p < r.pillars; p++) {
        ctx.fillRect(rx + p * (r.w / r.pillars), ry - r.h, 8, r.h);
      }
      ctx.fillRect(rx - 6, ry - r.h - 10, r.w + 4, 10);
    });
    drawRidge(0.5, height * 0.8, '#09080c', 50);

    clouds.forEach(c => {
      c.x += c.speed;
      if (c.x - c.w > worldW) c.x = -c.w;
      const sx = c.x - camX * 0.6;
      const sy = c.y - camY * 0.5;
      const grad = ctx.createRadialGradient(sx, sy, 10, sx, sy, c.w * 0.6);
      grad.addColorStop(0, `rgba(233, 226, 214, ${c.alpha})`);
      grad.addColorStop(1, 'rgba(6, 6, 8, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(sx, sy, c.w * 0.6, c.h, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    drawRidge(0.8, height * 0.92, '#060608', 35);

    motes.forEach(m => {
      m.y += m.vy;
      if (m.y < 0) m.y = worldH;
      const sx = m.x - camX;
      const sy = m.y - camY;
      if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) return;
      const a = 0.25 + 0.45 * Math.sin(time * 0.002 + m.phase);
      ctx.fillStyle = m.crimson ? `rgba(182, 37, 48, ${a})` : `rgba(233, 226, 214, ${a * 0.7})`;
      ctx.beginPath();
      ctx.arc(sx, sy, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    beacons.forEach(b => {
      const sx = b.x - camX;
      const sy = b.y - camY;
      const lit = state.attunedBeacons.has(b.id);
      const pulse = 1 + Math.sin(time * 0.003 + b.x) * 0.16;

      if (lit) {
        const beam = ctx.createLinearGradient(sx, sy, sx, sy - 320);
        beam.addColorStop(0, 'rgba(187, 151, 86, 0.22)');
        beam.addColorStop(1, 'rgba(187, 151, 86, 0)');
        ctx.fillStyle = beam;
        ctx.fillRect(sx - 5, sy - 320, 10, 320);
      }

      const aura = ctx.createRadialGradient(sx, sy, 2, sx, sy, 42 * pulse);
      aura.addColorStop(0, lit ? 'rgba(187, 151, 86, 0.48)' : 'rgba(182, 37, 48, 0.38)');
      aura.addColorStop(1, 'rgba(6, 6, 8, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(sx, sy, 42 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(sx, sy);
      ctx.strokeStyle = lit ? '#bb9756' : '#e9e2d6';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -18); ctx.lineTo(10, 0); ctx.lineTo(0, 18); ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(12, 12, 15, 0.92)';
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = lit ? '#bb9756' : '#b62530';
      ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();

      ctx.font = '600 11px "Cinzel", serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(233, 226, 214, 0.88)';
      ctx.fillText(b.title, 0, -26);
      ctx.restore();
    });

    ctx.beginPath();
    spirit.capePoints.forEach((pt, idx) => {
      const px = pt.x - camX;
      const py = pt.y - camY;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = 'rgba(187, 151, 86, 0.55)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();

    const sx = spirit.x - camX;
    const sy = spirit.y - camY;
    const wispGlow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 34);
    wispGlow.addColorStop(0, 'rgba(255, 248, 232, 0.95)');
    wispGlow.addColorStop(0.4, 'rgba(187, 151, 86, 0.42)');
    wispGlow.addColorStop(1, 'rgba(187, 151, 86, 0)');
    ctx.fillStyle = wispGlow;
    ctx.beginPath(); ctx.arc(sx, sy, 34, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#fff9ee';
    ctx.beginPath(); ctx.arc(sx, sy - 3, 4, 0, Math.PI * 2); ctx.fill();

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* =========================================================================
   HELPERS
   ========================================================================= */
let toastTimer;
function showToast(msg) {
  if (!els.vaultToast) return;
  els.vaultToast.textContent = msg;
  els.vaultToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.vaultToast.classList.remove('show'), 3600);
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', initVortex);
