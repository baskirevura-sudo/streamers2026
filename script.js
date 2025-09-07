// Демо-данные каталога (вымышленные)
const STREAMERS = [
  {
    id: "st1",
    name: "NovaFox",
    platform: "Twitch",
    genre: "FPS",
    language: "RU",
    tags: ["Valorant", "ранг Radiant", "ежедневные стримы"],
    bio: "Топ-игрок с разбором тактики и дружелюбным чатом.",
    avatar: "assets/ava1.svg",
    cover: "assets/thumb1.svg",
    link: "https://twitch.tv/"
  },
  {
    id: "st2",
    name: "KatanaFlow",
    platform: "YouTube",
    genre: "Variety",
    language: "UA",
    tags: ["инди-игры", "ретро", "IRL"],
    bio: "Эксперименты с форматами и уютные разговоры.",
    avatar: "assets/ava2.svg",
    cover: "assets/thumb2.svg",
    link: "https://youtube.com/"
  },
  {
    id: "st3",
    name: "IceMechanic",
    platform: "Kick",
    genre: "Strategy",
    language: "EN",
    tags: ["city builders", "Paradox", "гайды"],
    bio: "Глубокий анализ стратегий и челленджи на железных нервах.",
    avatar: "assets/ava3.svg",
    cover: "assets/thumb3.svg",
    link: "https://kick.com/"
  },
  {
    id: "st4",
    name: "MidLaneMuse",
    platform: "Twitch",
    genre: "MOBA",
    language: "RU",
    tags: ["League", "гайды", "ранги"],
    bio: "Обучение микро и макро, VOD-ревью, дуо-ранк.",
    avatar: "assets/ava4.svg",
    cover: "assets/thumb4.svg",
    link: "https://twitch.tv/"
  },
  {
    id: "st5",
    name: "StreetIRL",
    platform: "YouTube",
    genre: "IRL",
    language: "PL",
    tags: ["путешествия", "стримы с улиц", "ешь-повторяй"],
    bio: "По всему миру с рюкзаком и чатом.",
    avatar: "assets/ava5.svg",
    cover: "assets/thumb5.svg",
    link: "https://youtube.com/"
  },
  {
    id: "st6",
    name: "ClutchKing",
    platform: "Kick",
    genre: "Esports",
    language: "EN",
    tags: ["CS", "турниры", "аналитика"],
    bio: "Киберспорт как он есть — матчи, студийные разборы, гости.",
    avatar: "assets/ava6.svg",
    cover: "assets/thumb6.svg",
    link: "https://kick.com/"
  }
];

// Тема
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const SAVED = localStorage.getItem('theme');
if (SAVED) document.documentElement.dataset.theme = SAVED;
else document.documentElement.dataset.theme = prefersDark ? 'dark' : 'dark'; // по умолчанию тёмная

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Рендер карточек
const trendingRow = document.getElementById('trendingRow');
const catalogGrid = document.getElementById('catalogGrid');
const emptyState = document.getElementById('emptyState');

function makeCard(s) {
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <img class="thumb" src="${s.cover}" alt="Обложка ${s.name}" loading="lazy">
    <div class="card-body">
      <div class="title">${s.name}</div>
      <div class="meta">
        <span class="chip">📺 ${s.platform}</span>
        <span class="chip">🎮 ${s.genre}</span>
        <span class="chip">🌐 ${s.language}</span>
      </div>
      <div class="meta">${s.tags.map(t => `<span class="chip">#${t}</span>`).join(' ')}</div>
      <div class="actions">
        <button class="btn btn-profile" data-id="${s.id}">Профиль</button>
        <a class="btn-secondary" href="${s.link}" target="_blank" rel="noopener">Канал</a>
      </div>
    </div>
  `;
  return el;
}

function render(trending = [], catalog = []) {
  trendingRow.innerHTML = '';
  trending.forEach(s => trendingRow.appendChild(makeCard(s)));
  catalogGrid.innerHTML = '';
  catalog.forEach(s => catalogGrid.appendChild(makeCard(s)));
  emptyState.hidden = catalog.length > 0;
}

// Поиск и фильтры
const searchInput = document.getElementById('searchInput');
const platformFilter = document.getElementById('platformFilter');
const genreFilter = document.getElementById('genreFilter');
const clearBtn = document.getElementById('clearFilters');

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const pf = platformFilter.value;
  const gf = genreFilter.value;

  const list = STREAMERS.filter(s => {
    const matchesText = !q || [s.name, s.genre, s.platform, s.language, ...(s.tags||[])].join(' ').toLowerCase().includes(q);
    const matchesPf = !pf || s.platform === pf;
    const matchesG = !gf || s.genre === gf;
    return matchesText && matchesPf && matchesG;
  });

  const trending = list.slice(0, 3);
  render(trending, list);
  updateStats(list);
}

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  platformFilter.value = '';
  genreFilter.value = '';
  applyFilters();
});

['input','change'].forEach(ev => {
  searchInput.addEventListener(ev, applyFilters);
  platformFilter.addEventListener(ev, applyFilters);
  genreFilter.addEventListener(ev, applyFilters);
});

// Статистика
function updateStats(currentList = STREAMERS) {
  const total = currentList.length;
  const byPlatform = currentList.reduce((acc, s) => (acc[s.platform] = (acc[s.platform]||0)+1, acc), {});
  document.getElementById('statTotal').textContent = total;
  document.getElementById('statTwitch').textContent = byPlatform['Twitch'] || 0;
  document.getElementById('statYouTube').textContent = byPlatform['YouTube'] || 0;
  document.getElementById('statKick').textContent = byPlatform['Kick'] || 0;
}

// Модалка профиля
const modal = document.getElementById('profileModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const mAva = document.getElementById('modalAvatar');
const mTitle = document.getElementById('modalTitle');
const mBio = document.getElementById('modalBio');
const mPlat = document.getElementById('modalPlatform');
const mGenre = document.getElementById('modalGenre');
const mLang = document.getElementById('modalLang');
const mLink = document.getElementById('modalLink');

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-profile');
  if (btn) {
    const id = btn.dataset.id;
    const s = STREAMERS.find(x => x.id === id);
    if (!s) return;
    mAva.src = s.avatar;
    mTitle.textContent = s.name;
    mBio.textContent = s.bio;
    mPlat.textContent = s.platform;
    mGenre.textContent = s.genre;
    mLang.textContent = s.language;
    mLink.href = s.link;
    mLink.textContent = `Открыть ${s.platform}`;
    modal.setAttribute('aria-hidden', 'false');
  }
});

[modalClose, modalBackdrop].forEach(el => el.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'true');
}));

// Инициализация
render(STREAMERS.slice(0,3), STREAMERS);
updateStats();
applyFilters();
