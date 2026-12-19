/* =========================================================================
   VORTEX — CONFIGURATION & ARCHIVE DATABASE
   Rename servers, edit storage plans, or paste your own download links below.
   ========================================================================= */

// 1. Server Nodes (Easily renameable anytime)
const VORTEX_SERVERS = [
  { id: 'Vortex_russian', region: 'Northern Citadel', ping: '19ms', load: 'Optimal', capacity: '420 TB Free' },
  { id: 'Vortex_german',  region: 'Central Vault',    ping: '26ms', load: 'Stable',  capacity: '310 TB Free' },
  { id: 'Vortex_bl',      region: 'Abyssal Edge',     ping: '34ms', load: 'Active',  capacity: '580 TB Free' }
];

// 2. Downloadable Master Libraries
const VORTEX_LIBRARIES = [
  {
    id: 'LIB-01',
    code: 'PACK // NOIR-MASTER',
    title: 'Obsidian Noir Cinema Library',
    subtitle: '140 CURATED FILMS • 4K REMUX',
    size: '1.8 TB',
    filesCount: '140 Archives',
    description: 'Complete archival pack of atmospheric mystery, dark thriller, and neo-noir cinema encoded with lossless audio.',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80',
    checksum: '9a21f48e7b0c...e881a02f',
    files: [
      { title: 'Part 01 — Classic Monochrome Vault (42 Films)', size: '610 GB', url: '#download-pack-01' },
      { title: 'Part 02 — Modern Nocturnal Thrillers (58 Films)', size: '740 GB', url: '#download-pack-02' },
      { title: 'Part 03 — Rare Director Cuts (40 Films)', size: '450 GB', url: '#download-pack-03' }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: 'TAR.ZST Master', size: '1.8 TB', url: '#vortex-ru-lib01' },
      { server: 'Vortex_german',  format: 'Split 50GB ISO', size: '1.8 TB', url: '#vortex-de-lib01' },
      { server: 'Vortex_bl',      format: 'Direct Index',   size: '1.8 TB', url: '#vortex-bl-lib01' }
    ]
  },
  {
    id: 'LIB-02',
    code: 'PACK // ANIME-RELICS',
    title: 'Lost Anime Sanctuary Pack',
    subtitle: '65 COMPLETE SERIES • DUAL AUDIO',
    size: '2.4 TB',
    filesCount: '890 Episodes',
    description: 'Preserved dark fantasy, cyberpunk, and psychological anime series with dual audio tracks and lossless ASS subtitles.',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80',
    checksum: '3c90d11a4f72...b019c441',
    files: [
      { title: 'Volume A — 1990s Analog Masters', size: '820 GB', url: '#download-anime-a' },
      { title: 'Volume B — Dark Fantasy Anthology', size: '980 GB', url: '#download-anime-b' },
      { title: 'Volume C — OVA & Uncut Films', size: '600 GB', url: '#download-anime-c' }
    ],
    mirrors: [
      { server: 'Vortex_german',  format: 'HEVC 10-bit', size: '2.4 TB', url: '#vortex-de-lib02' },
      { server: 'Vortex_bl',      format: 'MKV Pack',    size: '2.4 TB', url: '#vortex-bl-lib02' }
    ]
  },
  {
    id: 'LIB-03',
    code: 'PACK // CARTOON-CELL',
    title: 'Classical Animation & Cartoon Vault',
    subtitle: '1930–2024 • RESTORED PRINTS',
    size: '940 GB',
    filesCount: '310 Titles',
    description: 'Hand-drawn theatrical cartoons, gothic stop-motion features, and restored animated classics preserved in raw fidelity.',
    banner: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1400&q=80',
    checksum: '77d8a34c1129...f4910e22',
    files: [
      { title: 'Gothic Stop-Motion Collection', size: '310 GB', url: '#download-toon-1' },
      { title: 'Restored Celluloid Shorts (1935-1980)', size: '630 GB', url: '#download-toon-2' }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: 'BluRay Remux', size: '940 GB', url: '#vortex-ru-lib03' },
      { server: 'Vortex_bl',      format: 'MP4 Archive',  size: '510 GB', url: '#vortex-bl-lib03' }
    ]
  },
  {
    id: 'LIB-04',
    code: 'PACK // SERIES-CHRONICLE',
    title: 'Midnight Mystery Series Archive',
    subtitle: '28 FULL SEASONS • WEB-DL / BLURAY',
    size: '3.1 TB',
    filesCount: '295 Episodes',
    description: 'Complete multi-season mystery, occult drama, and sci-fi series bundled cleanly by season for uninterrupted bulk download.',
    banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80',
    checksum: '11a0bc9823fe...8840ac10',
    files: [
      { title: 'Chronicle Pack I — Nordic & European Mystery', size: '1.5 TB', url: '#download-series-1' },
      { title: 'Chronicle Pack II — Sci-Fi & Anthology', size: '1.6 TB', url: '#download-series-2' }
    ],
    mirrors: [
      { server: 'Vortex_russian', format: '4K / 1080p', size: '3.1 TB', url: '#vortex-ru-lib04' },
      { server: 'Vortex_german',  format: '4K / 1080p', size: '3.1 TB', url: '#vortex-de-lib04' }
    ]
  }
];

// 3. Individual Downloadable Media (Movies, Series, Anime, Cartoons)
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
    synopsis: 'Beneath the frozen North Sea, an isolated excavation rig decodes a transmission older than human civilization. Direct multi-server archive.',
    checksum: 'e3b0c44298fc...a495991b',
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
      { title: 'Episode 01 — The Silent Manuscript', size: '1.5 GB', url: '#ep01' },
      { title: 'Episode 02 — Keeper of Embers', size: '1.6 GB', url: '#ep02' },
      { title: 'Episode 03 — Beyond the Black Wall', size: '1.5 GB', url: '#ep03' },
      { title: 'Full Season Batch Archive (.ZIP)', size: '18.4 GB', url: '#ep-batch' }
    ],
    mirrors: [
      { server: 'Vortex_german', format: 'HEVC 10-bit Batch', size: '18.4 GB', url: '#dl-vtx102-de' },
      { server: 'Vortex_bl',     format: 'MP4 Dual-Audio',    size: '11.2 GB', url: '#dl-vtx102-bl' }
    ]
  },
  {
    id: 'VTX-103',
    category: 'series',
    title: 'Archive Chamber 44',
    subtitle: 'SEASON 01 • 8 EPISODES',
    year: 2025,
    quality: '4K',
    size: '34.2 GB',
    sizeNumeric: 34.2,
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'An acoustic forensics specialist restores burned magnetic tapes from a sealed sanatorium, only to hear events that have yet to occur.',
    checksum: '7902699be42c...5f23879c',
    files: [
      { title: 'S01E01 — The Scorched Reel', size: '4.1 GB', url: '#s01e01' },
      { title: 'S01E02 — Frequency of Dread', size: '4.3 GB', url: '#s01e02' },
      { title: 'S01E03 — Dead Air Protocol', size: '4.2 GB', url: '#s01e03' }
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
    synopsis: 'A dark classical animation tale of a child who descends beneath the village belltower into a brass metropolis where sleep is harvested.',
    checksum: '2c624232cdd2...217710a4',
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
    synopsis: 'Seven travelers stranded in an alpine lodge realize at midnight that the road down the mountain no longer exists on any map.',
    checksum: '19581e27de7c...e90311d8',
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
    mirrors: [
      { server: 'Vortex_german', format: '720p Complete', size: '9.6 GB', url: '#dl-vtx106-de' },
      { server: 'Vortex_bl',     format: '720p Complete', size: '9.6 GB', url: '#dl-vtx106-bl' }
    ]
  }
];

// 4. Server Space Rental Packages
const VORTEX_PLANS = [
  {
    id: 'PLAN-WANDERER',
    tier: 'TIER I // INITIATE',
    name: 'Wanderer Vault',
    space: '500 GB Dedicated Space',
    price: '$9',
    period: '/ month',
    recommended: false,
    features: [
      'Hosted on Vortex_bl or Vortex_german',
      '5 Gbps Encrypted Direct Downloads',
      'Zero Bandwidth Throttling',
      'Private SFTP & WebDAV Access'
    ]
  },
  {
    id: 'PLAN-KEEPER',
    tier: 'TIER II // SANCTUARY',
    name: 'Keeper Monolith',
    space: '3 TB NVMe-Hybrid Space',
    price: '$24',
    period: '/ month',
    recommended: true,
    features: [
      'Choose Vortex_russian, German, or BL',
      '10 Gbps Unmetered Tunnel',
      'Instant Library Sync & Remote Pull',
      'Dual-Mirror Snapshot Protection'
    ]
  },
  {
    id: 'PLAN-ARCHIVIST',
    tier: 'TIER III // SOVEREIGN',
    name: 'Abyssal Cluster',
    space: '15 TB Isolated Partition',
    price: '$68',
    period: '/ month',
    recommended: false,
    features: [
      'Tri-Node Replication Across All 3 Servers',
      '25 Gbps Priority Fiber Uplink',
      'Dedicated Private Download Endpoints',
      'Zero-Knowledge Hardware Encryption'
    ]
  }
];

// 5. Fast Services
const VORTEX_FAST_SERVICES = [
  {
    id: 'SRV-TUNNEL',
    code: 'PROTOCOL 01',
    title: 'Zero-Throttle Priority Tunnel',
    description: 'Bind your IP to a direct encrypted route across Vortex_russian & Vortex_german for saturated line-speed pulls.',
    eta: 'Instant (~12 sec)',
    price: '$4 / pass'
  },
  {
    id: 'SRV-MIRROR',
    code: 'PROTOCOL 02',
    title: 'Instant Cross-Server Mirroring',
    description: 'Replicate any library or large archive between Vortex_russian, Vortex_german, and Vortex_bl within minutes.',
    eta: 'ETA ~3 mins',
    price: '$6 / sync'
  },
  {
    id: 'SRV-BUNDLE',
    code: 'PROTOCOL 03',
    title: 'Custom Archive Packager',
    description: 'Select movies, anime seasons, or series and let our node compile a single checksum-verified .TAR/.ZIP payload.',
    eta: 'ETA ~5 mins',
    price: '$3 / bundle'
  },
  {
    id: 'SRV-COLD',
    code: 'PROTOCOL 04',
    title: 'Encrypted Cold Vault Snapshot',
    description: 'Freeze your rented server partition into an air-gapped AES-256 recovery vault immune to accidental deletion.',
    eta: 'Instant Lock',
    price: '$8 / snapshot'
  }
];

/* =========================================================================
   APPLICATION STATE & DOM REFERENCES
   ========================================================================= */
const STORAGE_KEY = 'vortex_en_custom_media_v1';

const state = {
  items: [],
  category: 'all',
  quality: 'all',
  sort: 'default',
  search: '',
  activeServer: VORTEX_SERVERS[0].id,
  roamMode: false,
  attunedBeacons: new Set(),
  pendingLease: null
};

const els = {
  header: document.getElementById('vaultHeader'),
  serverNodes: document.getElementById('serverNodes'),
  archiveCounter: document.getElementById('archiveCounter'),
  activeServerDisplay: document.getElementById('activeServerDisplay'),
  librariesGrid: document.getElementById('librariesGrid'),
  libraryCountLabel: document.getElementById('libraryCountLabel'),
  vaultGrid: document.getElementById('vaultGrid'),
  emptyState: document.getElementById('emptyState'),
  currentCategoryTitle: document.getElementById('currentCategoryTitle'),
  catTabs: document.querySelectorAll('.cat-tab'),
  searchInput: document.getElementById('searchInput'),
  qualityFilter: document.getElementById('qualityFilter'),
  sortFilter: document.getElementById('sortFilter'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),

  // Plans & Rental
  plansGrid: document.getElementById('plansGrid'),
  rentalServerSelect: document.getElementById('rentalServerSelect'),
  rentalDurationSelect: document.getElementById('rentalDurationSelect'),
  rentalTierSelect: document.getElementById('rentalTierSelect'),
  storageSlider: document.getElementById('storageSlider'),
  storageValueDisplay: document.getElementById('storageValueDisplay'),
  customPriceDisplay: document.getElementById('customPriceDisplay'),
  customSpecsSummary: document.getElementById('customSpecsSummary'),
  reserveCustomBtn: document.getElementById('reserveCustomBtn'),

  // Fast Services
  servicesGrid: document.getElementById('servicesGrid'),

  // World Explorer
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

  // Download Modal
  downloadModal: document.getElementById('downloadModal'),
  closeDownloadModal: document.getElementById('closeDownloadModal'),
  modalBannerImg: document.getElementById('modalBannerImg'),
  modalCode: document.getElementById('modalCode'),
  modalType: document.getElementById('modalType'),
  modalQuality: document.getElementById('modalQuality'),
  modalYear: document.getElementById('modalYear'),
  modalSize: document.getElementById('modalSize'),
  modalTitle: document.getElementById('modalTitle'),
  modalSubtitle: document.getElementById('modalSubtitle'),
  modalDesc: document.getElementById('modalDesc'),
  modalChecksum: document.getElementById('modalChecksum'),
  modalActiveServer: document.getElementById('modalActiveServer'),
  packFilesSection: document.getElementById('packFilesSection'),
  packFilesCount: document.getElementById('packFilesCount'),
  packFilesList: document.getElementById('packFilesList'),
  mirrorsGrid: document.getElementById('mirrorsGrid'),

  // Upload Modal
  uploadModal: document.getElementById('uploadModal'),
  openUploadModalBtn: document.getElementById('openUploadModalBtn'),
  closeUploadModal: document.getElementById('closeUploadModal'),
  uploadForm: document.getElementById('uploadForm'),
  upServer: document.getElementById('upServer'),
  copyCodeBtn: document.getElementById('copyCodeBtn'),

  // Lease Modal
  leaseModal: document.getElementById('leaseModal'),
  closeLeaseModal: document.getElementById('closeLeaseModal'),
  leaseModalTitle: document.getElementById('leaseModalTitle'),
  leaseModalDesc: document.getElementById('leaseModalDesc'),
  leaseSummaryBox: document.getElementById('leaseSummaryBox'),
  confirmLeaseBtn: document.getElementById('confirmLeaseBtn'),

  vaultToast: document.getElementById('vaultToast')
};

/* =========================================================================
   INITIALIZATION
   ========================================================================= */
function initVortex() {
  loadItems();
  renderServerNodes();
  populateServerSelects();
  renderLibraries();
  renderMediaGrid();
  renderPlans();
  updateCustomRentalCalculator();
  renderFastServices();
  bindEvents();
  initOpenWorldCanvas();
}

function loadItems() {
  let custom = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) custom = JSON.parse(raw);
  } catch (_) {}
  state.items = [...custom, ...VORTEX_MEDIA];
}

/* =========================================================================
   SERVER NODES TELEMETRY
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
      els.activeServerDisplay.textContent = `Active Mirror Gate: ${srv.id}`;
      showToast(`Switched preferred download gate to ${srv.id}`);
    });
    els.serverNodes.appendChild(btn);
  });
}

function populateServerSelects() {
  [els.rentalServerSelect, els.upServer].forEach(select => {
    if (!select) return;
    select.innerHTML = '';
    VORTEX_SERVERS.forEach(srv => {
      const opt = document.createElement('option');
      opt.value = srv.id;
      opt.textContent = `${srv.id} (${srv.region} • ${srv.ping})`;
      select.appendChild(opt);
    });
  });
}

/* =========================================================================
   DOWNLOADABLE MASTER LIBRARIES
   ========================================================================= */
function renderLibraries() {
  els.librariesGrid.innerHTML = '';
  els.libraryCountLabel.textContent = `${VORTEX_LIBRARIES.length} Master Libraries Online`;

  VORTEX_LIBRARIES.forEach(lib => {
    const card = document.createElement('article');
    card.className = 'library-card';
    card.innerHTML = `
      <div>
        <div class="lib-top">
          <span class="lib-code">${escapeHtml(lib.code)}</span>
          <span class="lib-size-badge">${escapeHtml(lib.size)}</span>
        </div>
        <h3 class="lib-title">${escapeHtml(lib.title)}</h3>
        <p class="lib-desc">${escapeHtml(lib.description)}</p>
      </div>
      <div class="lib-footer">
        <span>${escapeHtml(lib.filesCount)} • ${lib.mirrors.length} Mirrors</span>
        <span class="lib-action">Open Download Manifest →</span>
      </div>
    `;
    card.addEventListener('click', () => openDownloadModal({
      ...lib,
      category: 'Library Pack',
      year: 'ARCHIVE'
    }));
    els.librariesGrid.appendChild(card);
  });
}

/* =========================================================================
   MEDIA ARCHIVE GRID (Download Only)
   ========================================================================= */
const CATEGORY_TITLES = {
  all: 'All Downloadable Media',
  movie: 'Movies Archive',
  series: 'Series Archive',
  anime: 'Anime Sanctuary',
  cartoon: 'Cartoons & Classical Animation'
};

function getFilteredMedia() {
  const q = state.search.trim().toLowerCase();
  const filtered = state.items.filter(item => {
    const matchCat = state.category === 'all' || item.category === state.category;
    const matchQual = state.quality === 'all' || item.quality === state.quality;
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
      item.id.toLowerCase().includes(q);
    return matchCat && matchQual && matchSearch;
  });

  if (state.sort === 'year-desc') {
    filtered.sort((a, b) => (b.year || 0) - (a.year || 0));
  } else if (state.sort === 'size-desc') {
    filtered.sort((a, b) => (b.sizeNumeric || 0) - (a.sizeNumeric || 0));
  }
  return filtered;
}

function renderMediaGrid() {
  const items = getFilteredMedia();
  els.vaultGrid.innerHTML = '';
  els.currentCategoryTitle.textContent = CATEGORY_TITLES[state.category] || 'Archive';
  els.archiveCounter.textContent = `${items.length + VORTEX_LIBRARIES.length} Payloads Indexed`;

  if (items.length === 0) {
    els.emptyState.classList.remove('hidden');
    return;
  }
  els.emptyState.classList.add('hidden');

  const fallbackSvg = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
      <rect width="400" height="600" fill="#111115"/>
      <circle cx="200" cy="270" r="68" fill="none" stroke="#8e1922" stroke-width="2"/>
      <text x="200" y="278" fill="#b89554" font-family="serif" font-size="22" text-anchor="middle">VORTEX</text>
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
          <span class="hover-code">${escapeHtml(item.id)} • DIRECT DOWNLOAD</span>
          <div class="hover-action-row">
            <span>Pull Mirrors</span>
            <span>⬇</span>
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

    card.addEventListener('click', () => openDownloadModal(item));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDownloadModal(item);
      }
    });
    frag.appendChild(card);
  });

  els.vaultGrid.appendChild(frag);
}

/* =========================================================================
   DOWNLOAD MANIFEST MODAL
   ========================================================================= */
function openDownloadModal(item) {
  els.modalBannerImg.src = item.backdrop || item.banner || item.poster || '';
  els.modalCode.textContent = item.id || item.code || 'VTX-ARCHIVE';
  els.modalType.textContent = item.category || 'Archive';
  els.modalQuality.textContent = item.quality || 'MULTI-FORMAT';
  els.modalYear.textContent = item.year || '2025';
  els.modalSize.textContent = item.size || 'Variable';
  els.modalTitle.textContent = item.title;
  els.modalSubtitle.textContent = item.subtitle || 'ENCRYPTED PAYLOAD MANIFEST';
  els.modalDesc.textContent = item.synopsis || item.description || '';
  els.modalChecksum.textContent = item.checksum || 'a4f901c8b3...9921e04b';
  els.modalActiveServer.textContent = `Preferred Gate: ${state.activeServer}`;

  // Individual files / episodes
  if (item.files && item.files.length > 0) {
    els.packFilesSection.classList.remove('hidden');
    els.packFilesCount.textContent = `${item.files.length} Files`;
    els.packFilesList.innerHTML = '';

    item.files.forEach(file => {
      const a = document.createElement('a');
      a.className = 'pack-file-row';
      a.href = file.url || '#';
      a.setAttribute('download', '');
      a.innerHTML = `
        <div>
          <strong>${escapeHtml(file.title)}</strong>
          <span>${escapeHtml(file.size || '')}</span>
        </div>
        <span class="pack-dl-icon">⬇</span>
      `;
      a.addEventListener('click', e => {
        if (file.url.startsWith('#')) e.preventDefault();
        showToast(`Initiating download: ${file.title} via ${state.activeServer}`);
      });
      els.packFilesList.appendChild(a);
    });
  } else {
    els.packFilesSection.classList.add('hidden');
  }

  // Server Mirrors
  els.mirrorsGrid.innerHTML = '';
  const mirrors = item.mirrors && item.mirrors.length
    ? item.mirrors
    : VORTEX_SERVERS.map(s => ({
        server: s.id,
        format: item.quality || 'MKV',
        size: item.size || '—',
        url: '#direct-download'
      }));

  mirrors.forEach(mirror => {
    const a = document.createElement('a');
    a.className = 'mirror-card';
    a.href = mirror.url || '#';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('download', '');
    a.innerHTML = `
      <div class="mirror-info">
        <strong>${escapeHtml(mirror.server)}</strong>
        <span>${escapeHtml(mirror.format)} • ${escapeHtml(mirror.size)}</span>
      </div>
      <span class="mirror-dl-tag">Download ⬇</span>
    `;
    a.addEventListener('click', e => {
      if (mirror.url.startsWith('#')) e.preventDefault();
      showToast(`Pulling payload from ${mirror.server}...`);
    });
    els.mirrorsGrid.appendChild(a);
  });

  els.downloadModal.classList.add('open');
  els.downloadModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDownloadModal() {
  els.downloadModal.classList.remove('open');
  els.downloadModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* =========================================================================
   SERVER SPACE RENTAL & PACKAGES
   ========================================================================= */
function renderPlans() {
  els.plansGrid.innerHTML = '';
  VORTEX_PLANS.forEach(plan => {
    const card = document.createElement('article');
    card.className = `plan-card ${plan.recommended ? 'recommended' : ''}`;
    card.innerHTML = `
      <div>
        <span class="plan-tier">${escapeHtml(plan.tier)}</span>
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
      openLeaseModal({
        title: `${plan.name} Allocation`,
        server: state.activeServer,
        space: plan.space,
        duration: 'Monthly Recurring',
        security: 'Sanctum Standard AES-256',
        total: `${plan.price} ${plan.period}`
      });
    });

    els.plansGrid.appendChild(card);
  });
}

function updateCustomRentalCalculator() {
  const tb = Number(els.storageSlider.value);
  const server = els.rentalServerSelect.value || state.activeServer;
  const durationOpt = els.rentalDurationSelect.selectedOptions[0];
  const months = Number(durationOpt.value);
  const discount = Number(durationOpt.dataset.discount || 1);
  const tierMult = Number(els.rentalTierSelect.value);

  const baseMonthly = 6 + tb * 4.5 * tierMult;
  const discountedMonthly = baseMonthly * discount;
  const totalCost = discountedMonthly * months;

  els.storageValueDisplay.textContent = `${tb} TB`;
  els.customPriceDisplay.textContent = `$${discountedMonthly.toFixed(2)} / mo`;
  els.customSpecsSummary.textContent =
    `Node: ${server} • ${tb} TB Dedicated • ${months} Month(s) • Total Due: $${totalCost.toFixed(2)}`;

  state.pendingLease = {
    title: 'Custom Partition Lease',
    server,
    space: `${tb} TB Isolated Partition`,
    duration: `${months} Month(s)`,
    security: els.rentalTierSelect.selectedOptions[0].textContent,
    total: `$${totalCost.toFixed(2)} ($${discountedMonthly.toFixed(2)}/mo)`
  };
}

function openLeaseModal(summary) {
  els.leaseModalTitle.textContent = summary.title;
  els.leaseModalDesc.textContent = 'Review your server space specifications before generating your allocation token.';
  els.leaseSummaryBox.innerHTML = `
    <div class="lease-row"><span>Host Server</span><strong>${escapeHtml(summary.server)}</strong></div>
    <div class="lease-row"><span>Allocated Space</span><strong>${escapeHtml(summary.space)}</strong></div>
    <div class="lease-row"><span>Lease Term</span><strong>${escapeHtml(summary.duration)}</strong></div>
    <div class="lease-row"><span>Protection Tier</span><strong>${escapeHtml(summary.security)}</strong></div>
    <div class="lease-row"><span>Estimated Total</span><strong>${escapeHtml(summary.total)}</strong></div>
  `;
  els.leaseModal.classList.add('open');
  els.leaseModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLeaseModal() {
  els.leaseModal.classList.remove('open');
  els.leaseModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* =========================================================================
   FAST SERVICES
   ========================================================================= */
function renderFastServices() {
  els.servicesGrid.innerHTML = '';
  VORTEX_FAST_SERVICES.forEach(srv => {
    const card = document.createElement('article');
    card.className = 'service-card';
    card.innerHTML = `
      <div>
        <div class="service-meta">
          <span>${escapeHtml(srv.code)}</span>
          <span>${escapeHtml(srv.price)}</span>
        </div>
        <h3>${escapeHtml(srv.title)}</h3>
        <p>${escapeHtml(srv.description)}</p>
      </div>
      <div class="service-bottom">
        <span class="service-eta">● ${escapeHtml(srv.eta)}</span>
        <button class="btn-secondary-brass">Dispatch</button>
      </div>
    `;

    card.querySelector('button').addEventListener('click', () => {
      openLeaseModal({
        title: `Express Service // ${srv.title}`,
        server: state.activeServer,
        space: 'On-Demand Protocol',
        duration: srv.eta,
        security: 'Priority Encrypted Tunnel',
        total: srv.price
      });
    });

    els.servicesGrid.appendChild(card);
  });
}

/* =========================================================================
   DEPLOY NEW FILE MODAL
   ========================================================================= */
function openUploadModal() {
  els.uploadModal.classList.add('open');
  els.uploadModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeUploadModal() {
  els.uploadModal.classList.remove('open');
  els.uploadModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function buildPayloadFromForm() {
  const title = document.getElementById('upTitle').value.trim();
  const subtitle = document.getElementById('upSub').value.trim();
  const category = document.getElementById('upCategory').value;
  const year = Number(document.getElementById('upYear').value) || 2026;
  const quality = document.getElementById('upQuality').value;
  const poster = document.getElementById('upPoster').value.trim();
  const size = document.getElementById('upSize').value.trim() || '3.2 GB';
  const server = els.upServer.value || state.activeServer;
  const url = document.getElementById('upDownload').value.trim();
  const synopsis = document.getElementById('upDesc').value.trim() || 'Indexed payload hosted in the VORTEX archive.';

  const codeNum = String(state.items.length + 101);
  return {
    id: `VTX-${codeNum}`,
    category,
    title: title || 'Untitled Archive',
    subtitle: subtitle ? subtitle.toUpperCase() : `${quality} ARCHIVE`,
    year,
    quality,
    size,
    sizeNumeric: parseFloat(size) || 2.0,
    poster: poster || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80',
    backdrop: poster || 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1500&q=80',
    synopsis,
    checksum: 'f91c20b4e7d2...1108a3bc',
    mirrors: [
      { server, format: `${quality} Direct`, size, url }
    ]
  };
}

/* =========================================================================
   OPEN-WORLD SKY-INSPIRED CANVAS (Lost Realms Explorer)
   ========================================================================= */
function initOpenWorldCanvas() {
  const canvas = els.worldCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  const worldWidth = 2400;
  const worldHeight = 1200;

  // Player Spirit Wisp
  const wisp = {
    x: 900,
    y: 540,
    vx: 0,
    vy: 0,
    targetX: null,
    targetY: null,
    trail: []
  };

  const keys = {};
  let cameraX = 400;
  let cameraY = 220;
  let activeBeacon = null;

  // Ambient drifting stars / embers
  const motes = Array.from({ length: 130 }, () => ({
    x: Math.random() * worldWidth,
    y: Math.random() * worldHeight,
    r: Math.random() * 2 + 0.5,
    speedY: -(Math.random() * 0.25 + 0.05),
    phase: Math.random() * Math.PI * 2,
    isCrimson: Math.random() > 0.78
  }));

  // World Sanctuaries / Monoliths across the open horizon
  const beacons = [
    {
      id: 'b-ru',
      x: 480,
      y: 420,
      type: 'SERVER MONOLITH',
      title: 'Vortex_russian',
      desc: 'Northern Citadel high-capacity node. Approach to set as active mirror.',
      actionLabel: 'Activate Vortex_russian [E]',
      onTrigger: () => {
        state.activeServer = 'Vortex_russian';
        renderServerNodes();
        els.activeServerDisplay.textContent = 'Active Mirror Gate: Vortex_russian';
        showToast('Attuned to Northern Monolith: Vortex_russian');
      }
    },
    {
      id: 'b-de',
      x: 1120,
      y: 340,
      type: 'SERVER MONOLITH',
      title: 'Vortex_german',
      desc: 'Central Obsidian Vault. Balanced latency & dual-mirror integrity.',
      actionLabel: 'Activate Vortex_german [E]',
      onTrigger: () => {
        state.activeServer = 'Vortex_german';
        renderServerNodes();
        els.activeServerDisplay.textContent = 'Active Mirror Gate: Vortex_german';
        showToast('Attuned to Central Monolith: Vortex_german');
      }
    },
    {
      id: 'b-bl',
      x: 1760,
      y: 430,
      type: 'SERVER MONOLITH',
      title: 'Vortex_bl',
      desc: 'Abyssal Edge Mirror. Vast cold-storage chambers for full libraries.',
      actionLabel: 'Activate Vortex_bl [E]',
      onTrigger: () => {
        state.activeServer = 'Vortex_bl';
        renderServerNodes();
        els.activeServerDisplay.textContent = 'Active Mirror Gate: Vortex_bl';
        showToast('Attuned to Abyssal Monolith: Vortex_bl');
      }
    },
    {
      id: 'b-lib',
      x: 760,
      y: 660,
      type: 'ARCHIVE SANCTUARY',
      title: 'The Master Libraries',
      desc: 'Multi-terabyte collections of noir cinema, anime, series, and cartoons.',
      actionLabel: 'Descend to Libraries [E]',
      onTrigger: () => document.getElementById('librariesSection').scrollIntoView({ behavior: 'smooth' })
    },
    {
      id: 'b-rent',
      x: 1460,
      y: 650,
      type: 'STORAGE TEMPLE',
      title: 'Server Space Leasing',
      desc: 'Claim an isolated encrypted partition on any VORTEX server.',
      actionLabel: 'Open Storage Configurator [E]',
      onTrigger: () => document.getElementById('rentalSection').scrollIntoView({ behavior: 'smooth' })
    },
    {
      id: 'b-relic',
      x: 2080,
      y: 280,
      type: 'LOST WINGED RELIC',
      title: 'Cipher of the Deep Gate',
      desc: 'A hidden celestial relic drifting at the edge of the abyss.',
      actionLabel: 'Claim Lost Relic [E]',
      onTrigger: () => {
        showToast('Lost Relic Claimed! Secret Code: VORTEX-ABYSS-20% (Use on custom partitions)');
      }
    }
  ];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
  }
  resize();
  window.addEventListener('resize', resize);

  // Input listeners
  window.addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === 'e' && activeBeacon && state.roamMode) {
      activeBeacon.onTrigger();
    }
  });
  window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
  });

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const clickWorldX = e.clientX - rect.left + cameraX;
    const clickWorldY = e.clientY - rect.top + cameraY;

    // Check if user clicked directly on a beacon
    const clickedBeacon = beacons.find(b => Math.hypot(b.x - clickWorldX, b.y - clickWorldY) < 48);
    if (clickedBeacon) {
      wisp.targetX = clickedBeacon.x;
      wisp.targetY = clickedBeacon.y;
      if (!state.roamMode) toggleRoam(true);
      return;
    }

    wisp.targetX = clickWorldX;
    wisp.targetY = clickWorldY;
    if (!state.roamMode) toggleRoam(true);
  });

  els.beaconActionBtn.addEventListener('click', () => {
    if (activeBeacon) activeBeacon.onTrigger();
  });

  function updatePhysics(time) {
    const speed = 4.6;
    let dx = 0;
    let dy = 0;

    if (state.roamMode) {
      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;

      if (dx !== 0 || dy !== 0) {
        wisp.targetX = null;
        wisp.targetY = null;
        const len = Math.hypot(dx, dy);
        wisp.vx += (dx / len) * 0.7;
        wisp.vy += (dy / len) * 0.7;
      } else if (wisp.targetX !== null) {
        const tx = wisp.targetX - wisp.x;
        const ty = wisp.targetY - wisp.y;
        const dist = Math.hypot(tx, ty);
        if (dist > 8) {
          wisp.vx += (tx / dist) * 0.55;
          wisp.vy += (ty / dist) * 0.55;
        } else {
          wisp.targetX = null;
          wisp.targetY = null;
        }
      }
    } else {
      // Gentle idle orbit when not actively roaming
      wisp.x = 940 + Math.cos(time * 0.0005) * 160;
      wisp.y = 480 + Math.sin(time * 0.0007) * 70;
    }

    wisp.vx *= 0.88;
    wisp.vy *= 0.88;
    const vel = Math.hypot(wisp.vx, wisp.vy);
    if (vel > speed) {
      wisp.vx = (wisp.vx / vel) * speed;
      wisp.vy = (wisp.vy / vel) * speed;
    }

    if (state.roamMode) {
      wisp.x = Math.max(80, Math.min(worldWidth - 80, wisp.x + wisp.vx));
      wisp.y = Math.max(100, Math.min(worldHeight - 100, wisp.y + wisp.vy));
    }

    // Trail
    wisp.trail.push({ x: wisp.x, y: wisp.y });
    if (wisp.trail.length > 26) wisp.trail.shift();

    // Smooth camera follow
    const targetCamX = Math.max(0, Math.min(worldWidth - width, wisp.x - width * 0.55));
    const targetCamY = Math.max(0, Math.min(worldHeight - height, wisp.y - height * 0.5));
    cameraX += (targetCamX - cameraX) * 0.06;
    cameraY += (targetCamY - cameraY) * 0.06;

    // Update HUD coordinates
    els.coordReadout.textContent = `POS ${String(Math.round(wisp.x)).padStart(4, '0')} : ${String(Math.round(wisp.y)).padStart(4, '0')} • ALT ${Math.round(1800 - wisp.y * 0.4)}m`;

    // Check nearby beacon
    let nearest = null;
    beacons.forEach(b => {
      const d = Math.hypot(b.x - wisp.x, b.y - wisp.y);
      if (d < 95) nearest = b;
    });

    if (nearest !== activeBeacon) {
      activeBeacon = nearest;
      if (nearest && state.roamMode) {
        if (!state.attunedBeacons.has(nearest.id)) {
          state.attunedBeacons.add(nearest.id);
          els.relicCounter.textContent = `Beacons Attuned: ${state.attunedBeacons.size} / ${beacons.length}`;
        }
        els.beaconPromptType.textContent = nearest.type;
        els.beaconPromptTitle.textContent = nearest.title;
        els.beaconPromptDesc.textContent = nearest.desc;
        els.beaconActionBtn.textContent = nearest.actionLabel;
        els.beaconPrompt.classList.remove('hidden');
      } else {
        els.beaconPrompt.classList.add('hidden');
      }
    }
  }

  function drawMountainLayer(offsetFactor, baseY, color, amp) {
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let sx = 0; sx <= width + 40; sx += 40) {
      const wx = sx + cameraX * offsetFactor;
      const mountainY =
        baseY -
        cameraY * (offsetFactor * 0.4) +
        Math.sin(wx * 0.0032) * amp +
        Math.cos(wx * 0.0085) * (amp * 0.45);
      ctx.lineTo(sx, mountainY);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function render(time) {
    updatePhysics(time);
    ctx.clearRect(0, 0, width, height);

    // Subtle celestial ring in sky
    const sunX = 1350 - cameraX * 0.25;
    const sunY = 230 - cameraY * 0.15;
    const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 240);
    halo.addColorStop(0, 'rgba(184, 149, 84, 0.22)');
    halo.addColorStop(0.45, 'rgba(142, 25, 34, 0.09)');
    halo.addColorStop(1, 'rgba(7, 7, 9, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 240, 0, Math.PI * 2);
    ctx.fill();

    // Parallax mountain & ruin ridges (Sky aesthetic in Obsidian tones)
    drawMountainLayer(0.2, height * 0.66, '#0d0c10', 65);
    drawMountainLayer(0.45, height * 0.78, '#0a090d', 52);
    drawMountainLayer(0.75, height * 0.9, '#070709', 38);

    // Constellation lines connecting server monoliths
    ctx.save();
    ctx.strokeStyle = 'rgba(184, 149, 84, 0.12)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    beacons.forEach((b, idx) => {
      const sx = b.x - cameraX;
      const sy = b.y - cameraY;
      if (idx === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.stroke();
    ctx.restore();

    // Drifting ambient motes
    motes.forEach(m => {
      m.y += m.speedY;
      if (m.y < 0) m.y = worldHeight;
      const sx = m.x - cameraX;
      const sy = m.y - cameraY;
      if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) return;

      const alpha = 0.25 + 0.45 * Math.sin(time * 0.002 + m.phase);
      ctx.fillStyle = m.isCrimson
        ? `rgba(181, 36, 47, ${alpha})`
        : `rgba(232, 225, 213, ${alpha * 0.75})`;
      ctx.beginPath();
      ctx.arc(sx, sy, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw Beacons / Monoliths
    beacons.forEach(b => {
      const sx = b.x - cameraX;
      const sy = b.y - cameraY;
      const pulse = 1 + Math.sin(time * 0.003 + b.x) * 0.18;
      const attuned = state.attunedBeacons.has(b.id);

      // Beacon Aura
      const grad = ctx.createRadialGradient(sx, sy, 2, sx, sy, 44 * pulse);
      grad.addColorStop(0, attuned ? 'rgba(184, 149, 84, 0.5)' : 'rgba(181, 36, 47, 0.42)');
      grad.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, 44 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Monolith Diamond Pillar
      ctx.save();
      ctx.translate(sx, sy);
      ctx.strokeStyle = attuned ? '#b89554' : '#e8e1d5';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(10, 0);
      ctx.lineTo(0, 18);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(13, 13, 16, 0.9)';
      ctx.fill();
      ctx.stroke();

      // Inner Core
      ctx.fillStyle = attuned ? '#b89554' : '#b5242f';
      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.font = '600 11px "Cinzel", serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(232, 225, 213, 0.85)';
      ctx.fillText(b.title, 0, -26);
      ctx.restore();
    });

    // Draw Player Wisp Trail & Light Spirit
    if (wisp.trail.length > 1) {
      for (let i = 0; i < wisp.trail.length; i++) {
        const pt = wisp.trail[i];
        const ratio = i / wisp.trail.length;
        ctx.fillStyle = `rgba(184, 149, 84, ${ratio * 0.35})`;
        ctx.beginPath();
        ctx.arc(pt.x - cameraX, pt.y - cameraY, ratio * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const wx = wisp.x - cameraX;
    const wy = wisp.y - cameraY;
    const wispGlow = ctx.createRadialGradient(wx, wy, 2, wx, wy, 32);
    wispGlow.addColorStop(0, 'rgba(255, 245, 225, 0.95)');
    wispGlow.addColorStop(0.35, 'rgba(184, 149, 84, 0.45)');
    wispGlow.addColorStop(1, 'rgba(184, 149, 84, 0)');
    ctx.fillStyle = wispGlow;
    ctx.beginPath();
    ctx.arc(wx, wy, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff9ee';
    ctx.beginPath();
    ctx.arc(wx, wy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

function toggleRoam(forceState = null) {
  state.roamMode = forceState !== null ? forceState : !state.roamMode;
  els.toggleRoamBtn.classList.toggle('active', state.roamMode);
  els.worldHeroContent.classList.toggle('roam-faded', state.roamMode);
  els.roamBtnText.textContent = state.roamMode
    ? 'Roaming Active (WASD / Click • Exit)'
    : 'Enter Free Roam (WASD / Mouse)';
  els.realmIndicator.textContent = state.roamMode
    ? 'FREE ROAM // SEEK THE MONOLITHS'
    : 'REALM I // THE OBSIDIAN HORIZON';

  if (!state.roamMode) {
    els.beaconPrompt.classList.add('hidden');
  } else {
    showToast('Free Roam active: Glide with WASD, Arrow Keys, or Click anywhere in the sky.');
  }
}

/* =========================================================================
   EVENT LISTENERS & HELPERS
   ========================================================================= */
function bindEvents() {
  window.addEventListener('scroll', () => {
    els.header.classList.toggle('scrolled', window.scrollY > 30);
  });

  els.toggleRoamBtn.addEventListener('click', () => toggleRoam());
  els.focusRoamHintBtn.addEventListener('click', () => toggleRoam(true));

  // Media Category & Filters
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

  // Custom Server Space Configurator
  [els.rentalServerSelect, els.rentalDurationSelect, els.rentalTierSelect, els.storageSlider].forEach(el => {
    el.addEventListener('input', updateCustomRentalCalculator);
  });

  els.reserveCustomBtn.addEventListener('click', () => {
    if (state.pendingLease) openLeaseModal(state.pendingLease);
  });

  // Modals Close
  els.closeDownloadModal.addEventListener('click', closeDownloadModal);
  els.downloadModal.addEventListener('click', e => {
    if (e.target === els.downloadModal) closeDownloadModal();
  });

  els.openUploadModalBtn.addEventListener('click', openUploadModal);
  els.closeUploadModal.addEventListener('click', closeUploadModal);
  els.uploadModal.addEventListener('click', e => {
    if (e.target === els.uploadModal) closeUploadModal();
  });

  els.closeLeaseModal.addEventListener('click', closeLeaseModal);
  els.leaseModal.addEventListener('click', e => {
    if (e.target === els.leaseModal) closeLeaseModal();
  });

  els.confirmLeaseBtn.addEventListener('click', () => {
    const token = 'VTX-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    closeLeaseModal();
    showToast(`Allocation confirmed! Sanctuary Token: ${token}`);
  });

  // Deploy New File Form
  els.uploadForm.addEventListener('submit', e => {
    e.preventDefault();
    const payload = buildPayloadFromForm();
    let existing = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) existing = JSON.parse(raw);
    } catch (_) {}
    existing.unshift(payload);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    state.items.unshift(payload);

    renderMediaGrid();
    els.uploadForm.reset();
    closeUploadModal();
    showToast(`Indexed "${payload.title}" into the download vault.`);
  });

  els.copyCodeBtn.addEventListener('click', () => {
    const payload = buildPayloadFromForm();
    const json = JSON.stringify(payload, null, 2);
    navigator.clipboard?.writeText(json).then(() => {
      showToast('JSON copied! Paste inside VORTEX_MEDIA in script.js.');
    }).catch(() => {
      console.log(json);
      showToast('Printed JSON to browser console.');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDownloadModal();
      closeUploadModal();
      closeLeaseModal();
    }
  });
}

let toastTimer;
function showToast(msg) {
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
