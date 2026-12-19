/* =========================================================================
   VORTEX — قاعدة بيانات الأعمال وروابط السيرفرات
   يمكنك تعديل الأسماء، الصور، وروابط الفيديوهات والتحميل هنا مباشرة بسهولة.
   ========================================================================= */

const VORTEX_DATABASE = [
  {
    id: 'VTX-001',
    featured: true,
    category: 'movie', // movie | series | anime | cartoon | video
    title: 'ظلال المحيط الميت',
    latinTitle: 'SHADOWS OF THE DEAD ABYSS',
    year: 2025,
    rating: 8.9,
    duration: '138 دقيقة',
    quality: '4K',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'في أعماق محطة منسية تحت بحر الشمال، يعثر طاقم التنقيب على إشارة مشفرة تسبق وجود البشرية. ما يبدأ كرحلة استكشافية يتحول إلى سباق للنجاة من كيان لا يترك أثراً خلفه.',
    // ضع رابط الفيديو المباشر (.mp4) أو رابط التضمين (iframe embed) هنا
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    mirrors: [
      { server: 'OMEGA-DE', format: 'MKV x265 • 4K', size: '6.8 GB', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
      { server: 'ABYSS-NL', format: 'MP4 • 1080p', size: '2.4 GB', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' }
    ]
  },
  {
    id: 'VTX-002',
    featured: false,
    category: 'anime',
    title: 'عهد الرماد: البوابة السابعة',
    latinTitle: 'COVENANT OF ASH',
    year: 2024,
    rating: 9.2,
    duration: '12 حلقة',
    quality: '1080p',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'في إمبراطورية تغطيها السحب القرمزية، يكتشف ناسخ مخطوطات قديمة أن أسماء الموتى تُمحى من ذاكرة الأحياء مقابل طاقة تشغيل الخوادم المحرمة.',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    episodes: [
      { title: 'الحلقة 01: المخطوطة الصامتة', duration: '24 د', streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' },
      { title: 'الحلقة 02: رماد الحارس', duration: '24 د', streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
      { title: 'الحلقة 03: ما وراء السور الأسود', duration: '25 د', streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' }
    ],
    mirrors: [
      { server: 'OMEGA-DE', format: 'HEVC 10-bit • 1080p', size: '4.1 GB (الموسم)', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' },
      { server: 'ECLIPSE-SG', format: 'MP4 • 720p', size: '1.9 GB (الموسم)', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' }
    ]
  },
  {
    id: 'VTX-003',
    featured: false,
    category: 'series',
    title: 'أرشيف الغرفة 44',
    latinTitle: 'ARCHIVE CHAMBER 44',
    year: 2025,
    rating: 8.7,
    duration: '8 حلقات',
    quality: '4K',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'محققة صوتيات تستعيد أشرطة كاسيت محترقة من أرشيف مستشفى مغلق منذ السبعينيات، فتكتشف أن الأصوات المسجلة تتنبأ بجرائم لم تقع بعد.',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    episodes: [
      { title: 'الحلقة 01: الشريط التالف', duration: '49 د', streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
      { title: 'الحلقة 02: تردد الخوف', duration: '52 د', streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' }
    ],
    mirrors: [
      { server: 'ABYSS-NL', format: 'WEB-DL • 4K', size: '9.2 GB', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' }
    ]
  },
  {
    id: 'VTX-004',
    featured: false,
    category: 'cartoon',
    title: 'ساعة التروس المنسية',
    latinTitle: 'THE FORGOTTEN CLOCKWORK',
    year: 2023,
    rating: 8.4,
    duration: '96 دقيقة',
    quality: '1080p',
    poster: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'فيلم كرتون مظلم بأسلوب كلاسيكي يحكي قصة طفل يجد مدينة ميكانيكية تحت ساعة القرية حيث يُسرق الوقت من النائمين.',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    mirrors: [
      { server: 'OMEGA-DE', format: 'MKV • 1080p', size: '1.8 GB', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }
    ]
  },
  {
    id: 'VTX-005',
    featured: false,
    category: 'movie',
    title: 'نزل الضباب الأحمر',
    latinTitle: 'THE CRIMSON FOG INN',
    year: 2022,
    rating: 8.1,
    duration: '118 دقيقة',
    quality: '1080p',
    poster: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'سبعة غرباء تحاصرهم عاصفة ثلجية في نزل جبلي معزول. مع منتصف الليل، يكتشف الجميع أن الطريق المؤدي إلى الوادي لم يعد موجوداً على الخرائط.',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    mirrors: [
      { server: 'ABYSS-NL', format: 'BluRay • 1080p', size: '3.2 GB', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' }
    ]
  },
  {
    id: 'VTX-006',
    featured: false,
    category: 'video',
    title: 'تسجيلات البث المنقطع // ملف نادر',
    latinTitle: 'INTERCEPTED SIGNAL 1998',
    year: 1998,
    rating: 7.9,
    duration: '19 دقيقة',
    quality: '720p',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=700&q=80',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1500&q=80',
    synopsis: 'مادة أرشيفية غامضة لبث فضائي متقطع التُقط في نهاية التسعينيات دون معرفة مصدر الإرسال حتى اليوم.',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    mirrors: [
      { server: 'ECLIPSE-SG', format: 'MP4 • 720p', size: '420 MB', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' }
    ]
  }
];

/* =========================================================================
   حالة المنصة وعناصر الواجهة
   ========================================================================= */
const CATEGORY_LABELS = {
  all: 'الأرشيف الكامل',
  movie: 'أفلام',
  series: 'مسلسلات',
  anime: 'أنمي',
  cartoon: 'كرتون',
  video: 'فيديوهات'
};

const STORAGE_KEY = 'vortex_custom_artifacts_v1';

const state = {
  items: [],
  category: 'all',
  quality: 'all',
  sort: 'default',
  search: '',
  activeServer: 'OMEGA-DE',
  activeItem: null,
  activeEpisodeIndex: 0
};

// عناصر DOM
const els = {
  header: document.getElementById('vaultHeader'),
  navLinks: document.querySelectorAll('.nav-link'),
  searchInput: document.getElementById('searchInput'),
  qualityFilter: document.getElementById('qualityFilter'),
  sortFilter: document.getElementById('sortFilter'),
  vaultGrid: document.getElementById('vaultGrid'),
  emptyState: document.getElementById('emptyState'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),
  archiveCounter: document.getElementById('archiveCounter'),
  currentCategoryTitle: document.getElementById('currentCategoryTitle'),
  activeServerDisplay: document.getElementById('activeServerDisplay'),
  serverNodes: document.querySelectorAll('.node-chip'),
  resetHomeBtn: document.getElementById('resetHomeBtn'),

  // Hero
  heroBackdrop: document.getElementById('heroBackdrop'),
  heroCode: document.getElementById('heroCode'),
  heroQuality: document.getElementById('heroQuality'),
  heroYear: document.getElementById('heroYear'),
  heroTitle: document.getElementById('heroTitle'),
  heroLatinTitle: document.getElementById('heroLatinTitle'),
  heroSynopsis: document.getElementById('heroSynopsis'),
  heroWatchBtn: document.getElementById('heroWatchBtn'),
  heroDownloadBtn: document.getElementById('heroDownloadBtn'),

  // Screening Modal
  screeningModal: document.getElementById('screeningModal'),
  closeScreeningModal: document.getElementById('closeScreeningModal'),
  playerPlaceholder: document.getElementById('playerPlaceholder'),
  modalPosterBackdrop: document.getElementById('modalPosterBackdrop'),
  startStreamBtn: document.getElementById('startStreamBtn'),
  videoContainer: document.getElementById('videoContainer'),
  modalCode: document.getElementById('modalCode'),
  modalType: document.getElementById('modalType'),
  modalRating: document.getElementById('modalRating'),
  modalYear: document.getElementById('modalYear'),
  modalDuration: document.getElementById('modalDuration'),
  modalTitle: document.getElementById('modalTitle'),
  modalLatin: document.getElementById('modalLatin'),
  modalDesc: document.getElementById('modalDesc'),
  episodesSection: document.getElementById('episodesSection'),
  episodesCount: document.getElementById('episodesCount'),
  episodesList: document.getElementById('episodesList'),
  mirrorsGrid: document.getElementById('mirrorsGrid'),
  modalActiveServer: document.getElementById('modalActiveServer'),

  // Upload Modal
  uploadModal: document.getElementById('uploadModal'),
  openUploadModalBtn: document.getElementById('openUploadModalBtn'),
  closeUploadModal: document.getElementById('closeUploadModal'),
  uploadForm: document.getElementById('uploadForm'),
  copyCodeBtn: document.getElementById('copyCodeBtn'),
  vaultToast: document.getElementById('vaultToast')
};

/* =========================================================================
   التهيئة الأولية
   ========================================================================= */
function initVortex() {
  loadItems();
  renderHero();
  renderGrid();
  bindEvents();
}

function loadItems() {
  let customItems = [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) customItems = JSON.parse(saved);
  } catch (e) {
    console.warn('تعذر قراءة الملفات المحفوظة محلياً:', e);
  }
  state.items = [...customItems, ...VORTEX_DATABASE];
}

/* =========================================================================
   الواجهة الرئيسية (Hero)
   ========================================================================= */
function renderHero() {
  const featured = state.items.find(item => item.featured) || state.items[0];
  if (!featured) return;

  els.heroBackdrop.style.backgroundImage = `url('${featured.backdrop || featured.poster}')`;
  els.heroCode.textContent = `ملف سري // ${featured.id}`;
  els.heroQuality.textContent = `${featured.quality} ARCHIVE`;
  els.heroYear.textContent = featured.year;
  els.heroTitle.textContent = featured.title;
  els.heroLatinTitle.textContent = featured.latinTitle || 'VORTEX ARCHIVE';
  els.heroSynopsis.textContent = featured.synopsis;

  els.heroWatchBtn.onclick = () => openScreeningModal(featured, true);
  els.heroDownloadBtn.onclick = () => openScreeningModal(featured, false);
}

/* =========================================================================
   تصفية وعرض شبكة الأرشيف
   ========================================================================= */
function getFilteredItems() {
  const query = state.search.trim().toLowerCase();

  let filtered = state.items.filter(item => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    const matchQuality = state.quality === 'all' || item.quality === state.quality;
    const matchSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      (item.latinTitle && item.latinTitle.toLowerCase().includes(query)) ||
      item.id.toLowerCase().includes(query);

    return matchCategory && matchQuality && matchSearch;
  });

  if (state.sort === 'year-desc') {
    filtered.sort((a, b) => b.year - a.year);
  } else if (state.sort === 'rating-desc') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

function renderGrid() {
  const items = getFilteredItems();
  els.vaultGrid.innerHTML = '';

  els.currentCategoryTitle.textContent = CATEGORY_LABELS[state.category] || 'الأرشيف';
  els.archiveCounter.textContent = `${items.length} ملفات متاحة`;

  if (items.length === 0) {
    els.emptyState.classList.remove('hidden');
    return;
  }

  els.emptyState.classList.add('hidden');

  const fragment = document.createDocumentFragment();
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'artifact-card';
    card.tabIndex = 0;

    // صورة بديلة داكنة في حال تعذر تحميل الرابط
    const fallbackSvg = encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
        <rect width="400" height="600" fill="#111115"/>
        <circle cx="200" cy="270" r="70" fill="none" stroke="#8e1922" stroke-width="2"/>
        <text x="200" y="278" fill="#b89554" font-family="serif" font-size="24" text-anchor="middle">VORTEX</text>
        <text x="200" y="370" fill="#625d56" font-family="monospace" font-size="14" text-anchor="middle">${item.id}</text>
      </svg>
    `);

    card.innerHTML = `
      <div class="poster-frame">
        <div class="card-badges">
          <span class="badge-cat">${CATEGORY_LABELS[item.category] || 'ملف'}</span>
          <span class="badge-qual">${item.quality}</span>
        </div>
        <img src="${item.poster || ''}" alt="${escapeHtml(item.title)}" loading="lazy"
             onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,${fallbackSvg}'" />
        <div class="poster-hover-overlay">
          <span class="hover-code">${item.id} • ${item.duration || ''}</span>
          <div class="hover-action-row">
            <span>مشاهدة وتحميل</span>
            <span>←</span>
          </div>
        </div>
      </div>
      <div class="card-info">
        <h3 class="card-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</h3>
        <div class="card-sub">
          <span>${item.year}</span>
          <span class="card-rating">★ ${item.rating || '—'}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openScreeningModal(item, false));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openScreeningModal(item, false);
      }
    });

    fragment.appendChild(card);
  });

  els.vaultGrid.appendChild(fragment);
}

/* =========================================================================
   غرفة العرض والمشاهدة والتحميل (Screening Modal)
   ========================================================================= */
function openScreeningModal(item, autoPlay = false) {
  state.activeItem = item;
  state.activeEpisodeIndex = 0;

  resetPlayerView();

  els.modalPosterBackdrop.src = item.backdrop || item.poster || '';
  els.modalCode.textContent = item.id;
  els.modalType.textContent = CATEGORY_LABELS[item.category] || 'ملف';
  els.modalRating.textContent = `★ ${item.rating || 'N/A'}`;
  els.modalYear.textContent = item.year;
  els.modalDuration.textContent = item.duration || '';
  els.modalTitle.textContent = item.title;
  els.modalLatin.textContent = item.latinTitle || '';
  els.modalDesc.textContent = item.synopsis || 'لا يوجد وصف متاح لهذا الملف.';
  els.modalActiveServer.textContent = `البوابة: ${state.activeServer}`;

  renderEpisodes(item);
  renderMirrors(item);

  els.screeningModal.classList.add('open');
  els.screeningModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (autoPlay) {
    startCurrentStream();
  }
}

function closeScreeningModal() {
  els.screeningModal.classList.remove('open');
  els.screeningModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  resetPlayerView();
}

function resetPlayerView() {
  els.videoContainer.innerHTML = '';
  els.videoContainer.classList.add('hidden');
  els.playerPlaceholder.classList.remove('hidden');
}

function getCurrentStreamUrl() {
  const item = state.activeItem;
  if (!item) return '';
  if (item.episodes && item.episodes.length > 0) {
    return item.episodes[state.activeEpisodeIndex]?.streamUrl || item.streamUrl;
  }
  return item.streamUrl;
}

function startCurrentStream() {
  const url = getCurrentStreamUrl();
  if (!url) {
    showToast('لا يوجد رابط بث مضاف لهذا الملف بعد.');
    return;
  }

  els.playerPlaceholder.classList.add('hidden');
  els.videoContainer.classList.remove('hidden');
  els.videoContainer.innerHTML = '';

  const isDirectVideo = /\.(mp4|webm|ogg|mkv)(\?.*)?$/i.test(url);

  if (isDirectVideo) {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = url;
    els.videoContainer.appendChild(video);
  } else {
    // يدعم روابط التضمين (YouTube / Google Drive / Stream Embeds)
    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.allow = 'autoplay; fullscreen; encrypted-media';
    iframe.allowFullscreen = true;
    els.videoContainer.appendChild(iframe);
  }
}

function renderEpisodes(item) {
  if (!item.episodes || item.episodes.length === 0) {
    els.episodesSection.classList.add('hidden');
    els.episodesList.innerHTML = '';
    return;
  }

  els.episodesSection.classList.remove('hidden');
  els.episodesCount.textContent = `${item.episodes.length} حلقات`;
  els.episodesList.innerHTML = '';

  item.episodes.forEach((ep, index) => {
    const btn = document.createElement('button');
    btn.className = `episode-btn ${index === state.activeEpisodeIndex ? 'active' : ''}`;
    btn.innerHTML = `
      <strong>${escapeHtml(ep.title)}</strong>
      <span>${ep.duration || ''}</span>
    `;
    btn.addEventListener('click', () => {
      state.activeEpisodeIndex = index;
      document.querySelectorAll('.episode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      startCurrentStream();
    });
    els.episodesList.appendChild(btn);
  });
}

function renderMirrors(item) {
  els.mirrorsGrid.innerHTML = '';
  const mirrors = item.mirrors && item.mirrors.length
    ? item.mirrors
    : [{ server: state.activeServer, format: item.quality, size: 'غير محدد', url: item.streamUrl || '#' }];

  mirrors.forEach(mirror => {
    const link = document.createElement('a');
    link.className = 'mirror-card';
    link.href = mirror.url || '#';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('download', '');

    link.innerHTML = `
      <div class="mirror-info">
        <strong>NODE // ${escapeHtml(mirror.server)}</strong>
        <span>${escapeHtml(mirror.format)} • ${escapeHtml(mirror.size || '')}</span>
      </div>
      <span class="mirror-dl-tag">تحميل ⬇</span>
    `;

    link.addEventListener('click', () => {
      showToast(`جاري طلب التحميل من الخادم ${mirror.server}...`);
    });

    els.mirrorsGrid.appendChild(link);
  });
}

/* =========================================================================
   رفع وإضافة ملف جديد للسيرفر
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

function buildArtifactFromForm() {
  const title = document.getElementById('upTitle').value.trim();
  const latin = document.getElementById('upLatin').value.trim();
  const category = document.getElementById('upCategory').value;
  const year = Number(document.getElementById('upYear').value) || 2026;
  const quality = document.getElementById('upQuality').value;
  const poster = document.getElementById('upPoster').value.trim();
  const streamUrl = document.getElementById('upVideo').value.trim();
  const dlUrl = document.getElementById('upDownload').value.trim() || streamUrl;
  const size = document.getElementById('upSize').value.trim() || '2.0 GB';
  const synopsis = document.getElementById('upDesc').value.trim() || 'ملف مضاف حديثاً إلى أرشيف VORTEX.';

  const codeNum = String(state.items.length + 1).padStart(3, '0');

  return {
    id: `VTX-${codeNum}`,
    featured: false,
    category,
    title: title || 'عمل غير معنون',
    latinTitle: latin ? latin.toUpperCase() : 'UNKNOWN ARTIFACT',
    year,
    rating: 8.5,
    duration: category === 'series' || category === 'anime' ? 'موسم 1' : '115 دقيقة',
    quality,
    poster: poster || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80',
    backdrop: poster || 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1500&q=80',
    synopsis,
    streamUrl,
    mirrors: [
      { server: state.activeServer, format: `MP4 • ${quality}`, size, url: dlUrl }
    ]
  };
}

function saveCustomArtifact(artifact) {
  let existing = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) existing = JSON.parse(raw);
  } catch (_) {}

  existing.unshift(artifact);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  state.items.unshift(artifact);
}

/* =========================================================================
   الأحداث (Events)
   ========================================================================= */
function bindEvents() {
  // تأثير التمرير على الهيدر
  window.addEventListener('scroll', () => {
    els.header.classList.toggle('scrolled', window.scrollY > 30);
  });

  // التصنيفات
  els.navLinks.forEach(btn => {
    btn.addEventListener('click', () => {
      els.navLinks.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.category;
      renderGrid();
    });
  });

  // العودة للرئيسية من الشعار
  els.resetHomeBtn.addEventListener('click', e => {
    e.preventDefault();
    resetAllFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // البحث والفلاتر
  els.searchInput.addEventListener('input', e => {
    state.search = e.target.value;
    renderGrid();
  });

  els.qualityFilter.addEventListener('change', e => {
    state.quality = e.target.value;
    renderGrid();
  });

  els.sortFilter.addEventListener('change', e => {
    state.sort = e.target.value;
    renderGrid();
  });

  els.clearFiltersBtn.addEventListener('click', resetAllFilters);

  // تبديل السيرفر النشط
  els.serverNodes.forEach(node => {
    node.addEventListener('click', () => {
      els.serverNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      state.activeServer = node.dataset.server;
      els.activeServerDisplay.textContent = `البوابة المختارة: ${state.activeServer}`;
      showToast(`تم التحويل إلى الخادم ${state.activeServer}`);
    });
  });

  // نافذة المشاهدة
  els.startStreamBtn.addEventListener('click', startCurrentStream);
  els.closeScreeningModal.addEventListener('click', closeScreeningModal);
  els.screeningModal.addEventListener('click', e => {
    if (e.target === els.screeningModal) closeScreeningModal();
  });

  // نافذة الرفع
  els.openUploadModalBtn.addEventListener('click', openUploadModal);
  els.closeUploadModal.addEventListener('click', closeUploadModal);
  els.uploadModal.addEventListener('click', e => {
    if (e.target === els.uploadModal) closeUploadModal();
  });

  els.uploadForm.addEventListener('submit', e => {
    e.preventDefault();
    const newArtifact = buildArtifactFromForm();
    saveCustomArtifact(newArtifact);
    renderGrid();
    els.uploadForm.reset();
    closeUploadModal();
    showToast(`تم إدراج "${newArtifact.title}" في الأرشيف بنجاح.`);
  });

  els.copyCodeBtn.addEventListener('click', () => {
    const newArtifact = buildArtifactFromForm();
    const code = JSON.stringify(newArtifact, null, 2);
    navigator.clipboard?.writeText(code).then(() => {
      showToast('تم نسخ كود العنصر! الصقه داخل مصفوفة VORTEX_DATABASE في script.js');
    }).catch(() => {
      console.log(code);
      showToast('تعذر النسخ التلقائي، تم طباعة الكود في Console.');
    });
  });

  // إغلاق النوافذ بزر ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (els.screeningModal.classList.contains('open')) closeScreeningModal();
      if (els.uploadModal.classList.contains('open')) closeUploadModal();
    }
  });
}

function resetAllFilters() {
  state.category = 'all';
  state.quality = 'all';
  state.sort = 'default';
  state.search = '';

  els.searchInput.value = '';
  els.qualityFilter.value = 'all';
  els.sortFilter.value = 'default';
  els.navLinks.forEach(b => b.classList.toggle('active', b.dataset.category === 'all'));

  renderGrid();
}

/* =========================================================================
   أدوات مساعدة
   ========================================================================= */
let toastTimer;
function showToast(message) {
  els.vaultToast.textContent = message;
  els.vaultToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.vaultToast.classList.remove('show');
  }, 3200);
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
