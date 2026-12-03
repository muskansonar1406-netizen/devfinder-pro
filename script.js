/**
 * devfinder Pro - GitHub Developer Intelligence & Admin Suite
 * Pure Vanilla JavaScript (ES6+) Implementation
 */

// ==========================================================================
// A. DOM Element Selectors
// ==========================================================================

// Auth Screen Elements
const authScreen = document.getElementById('auth-screen');
const appScreen = document.getElementById('app-screen');
const tabLogin = document.getElementById('tab-login');
const tabAdminLogin = document.getElementById('tab-admin-login');
const tabRegister = document.getElementById('tab-register');
const loginForm = document.getElementById('login-form');
const adminLoginForm = document.getElementById('admin-login-form');
const registerForm = document.getElementById('register-form');

const loginUsernameInput = document.getElementById('login-username');
const loginPasswordInput = document.getElementById('login-password');
const loginError = document.getElementById('login-error');
const btnDemoLogin = document.getElementById('btn-demo-login');

const adminUsernameInput = document.getElementById('admin-username');
const adminPasswordInput = document.getElementById('admin-password');
const adminLoginError = document.getElementById('admin-login-error');
const btnDemoAdmin = document.getElementById('btn-demo-admin');

const regNameInput = document.getElementById('reg-name');
const regUsernameInput = document.getElementById('reg-username');
const regPasswordInput = document.getElementById('reg-password');
const regError = document.getElementById('reg-error');

const userInitialsEl = document.getElementById('user-initials');
const userNameDisplayEl = document.getElementById('user-name-display');
const userRoleBadgeEl = document.getElementById('user-role-badge');
const btnLogout = document.getElementById('btn-logout');

// Navigation Tabs
const navBtnFinder = document.getElementById('nav-btn-finder');
const navBtnCompare = document.getElementById('nav-btn-compare');
const navBtnAdmin = document.getElementById('nav-btn-admin');
const viewFinder = document.getElementById('view-finder');
const viewCompare = document.getElementById('view-compare');
const viewAdmin = document.getElementById('view-admin');

// Theme Elements
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeText = document.getElementById('theme-text');
const themeIconSun = document.getElementById('theme-icon-sun');
const themeIconMoon = document.getElementById('theme-icon-moon');

// Search Elements
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchError = document.getElementById('search-error');
const searchBtn = document.getElementById('search-btn');

// Chips & Favorites
const quickChipsContainer = document.getElementById('quick-chips');
const favoritesChipsContainer = document.getElementById('favorites-chips');

// Toolbar Elements
const btnFavorite = document.getElementById('btn-favorite');
const favoriteText = document.getElementById('favorite-text');
const btnPrint = document.getElementById('btn-print');
const btnCopyUrl = document.getElementById('btn-copy-url');
const copyUrlText = document.getElementById('copy-url-text');

// Loading & Profile Card Elements
const loadingOverlay = document.getElementById('loading-overlay');
const profileCard = document.getElementById('profile-card');
const avatarEl = document.getElementById('avatar');
const nameEl = document.getElementById('name');
const usernameEl = document.getElementById('username');
const joinedDateEl = document.getElementById('joined-date');
const bioEl = document.getElementById('bio');
const reposCountEl = document.getElementById('repos-count');
const followersCountEl = document.getElementById('followers-count');
const followingCountEl = document.getElementById('following-count');

// Tech Stack Elements
const techStackSummary = document.getElementById('tech-stack-summary');
const techStackBar = document.getElementById('tech-stack-bar');
const techStackLegend = document.getElementById('tech-stack-legend');

// Links Elements
const locationItem = document.getElementById('link-location-item');
const locationEl = document.getElementById('location');
const blogItem = document.getElementById('link-blog-item');
const blogEl = document.getElementById('blog');
const twitterItem = document.getElementById('link-twitter-item');
const twitterEl = document.getElementById('twitter');
const companyItem = document.getElementById('link-company-item');
const companyEl = document.getElementById('company');

// Repositories Elements
const reposList = document.getElementById('repos-list');

// Compare View Elements
const compareForm = document.getElementById('compare-form');
const compareUser1Input = document.getElementById('compare-user1');
const compareUser2Input = document.getElementById('compare-user2');
const compareError = document.getElementById('compare-error');
const btnRunCompare = document.getElementById('btn-run-compare');
const compareResults = document.getElementById('compare-results');
const compareCard1 = document.getElementById('compare-card-1');
const compareCard2 = document.getElementById('compare-card-2');
const compareSummaryBox = document.getElementById('compare-summary-box');

// Admin Elements
const kpiTotalSearches = document.getElementById('kpi-total-searches');
const kpiTotalUsers = document.getElementById('kpi-total-users');
const kpiApiLimit = document.getElementById('kpi-api-limit');
const kpiApiBar = document.getElementById('kpi-api-bar');
const kpiApiStatus = document.getElementById('kpi-api-status');

const adminSubTabs = document.querySelectorAll('.admin-sub-tab');
const adminTabContents = document.querySelectorAll('.admin-tab-content');

const btnShowAddUser = document.getElementById('btn-show-add-user');
const addUserCard = document.getElementById('add-user-card');
const adminAddUserForm = document.getElementById('admin-add-user-form');
const newUserName = document.getElementById('new-user-name');
const newUserUsername = document.getElementById('new-user-username');
const newUserRole = document.getElementById('new-user-role');
const btnCancelAddUser = document.getElementById('btn-cancel-add-user');

const adminUsersTableBody = document.getElementById('admin-users-table-body');
const adminLogsTableBody = document.getElementById('admin-logs-table-body');
const btnClearLogs = document.getElementById('btn-clear-logs');
const adminLeaderboardContainer = document.getElementById('admin-leaderboard-container');

const settingDefaultUser = document.getElementById('setting-default-user');
const btnSaveDefaultUser = document.getElementById('btn-save-default-user');
const btnToggleCompareFeature = document.getElementById('btn-toggle-compare-feature');
const btnExportTelemetry = document.getElementById('btn-export-telemetry');
const btnFactoryReset = document.getElementById('btn-factory-reset');

// Programming Language Color Map
const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Shell: '#89e051',
  Dart: '#00B4AB',
  Vue: '#41b883',
  R: '#198CE7',
  Scala: '#c22d40',
  Elixir: '#6e4a7e',
  Haskell: '#5e5086',
  Lua: '#000080'
};

// ==========================================================================
// B. State & Initialization
// ==========================================================================

const THEME_STORAGE_KEY = 'devfinder_theme';
const AUTH_STORAGE_KEY = 'devfinder_session_user';
const FAVORITES_STORAGE_KEY = 'devfinder_favorites';
const USERS_STORAGE_KEY = 'devfinder_registered_users';
const LOGS_STORAGE_KEY = 'devfinder_audit_logs';
const COUNTS_STORAGE_KEY = 'devfinder_search_counts';
const SETTINGS_STORAGE_KEY = 'devfinder_system_settings';

let currentSessionUser = null;
let currentLoadedUser = null;

// Initial Seed Users for Admin Directory
const SEED_USERS = [
  { id: '1', name: 'Muskan Sonar (Admin)', username: 'admin', role: 'admin', status: 'active', joined: '15 Nov 2026' },
  { id: '2', name: 'Muskan Sonar', username: 'muskan', role: 'user', status: 'active', joined: '16 Nov 2026' },
  { id: '3', name: 'Dan Abramov Fan', username: 'gaearon_user', role: 'user', status: 'active', joined: '18 Nov 2026' },
  { id: '4', name: 'Test Student', username: 'student2026', role: 'user', status: 'blocked', joined: '20 Nov 2026' }
];

// Initial Seed Audit Logs
const SEED_LOGS = [
  { id: '1', timestamp: '20 Nov 2026, 21:05', user: 'admin', target: 'torvalds', status: 200, latency: '190ms' },
  { id: '2', timestamp: '20 Nov 2026, 21:12', user: 'muskan', target: 'muskansonar1406-netizen', status: 200, latency: '210ms' },
  { id: '3', timestamp: '21 Nov 2026, 10:30', user: 'admin', target: 'gaearon', status: 200, latency: '180ms' },
  { id: '4', timestamp: '22 Nov 2026, 14:15', user: 'student2026', target: 'invaliduser99999', status: 404, latency: '320ms' },
  { id: '5', timestamp: '24 Nov 2026, 18:40', user: 'muskan', target: 'octocat', status: 200, latency: '150ms' }
];

const SEED_COUNTS = {
  torvalds: 12,
  octocat: 9,
  'muskansonar1406-netizen': 7,
  gaearon: 5
};

function initApp() {
  initTheme();
  initSeedData();
  checkAuthSession();
  renderFavoritesChips();
  initAdminSubTabs();
  checkApiRateLimit();
}

function initSeedData() {
  if (!localStorage.getItem(USERS_STORAGE_KEY)) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem(LOGS_STORAGE_KEY)) {
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(SEED_LOGS));
  }
  if (!localStorage.getItem(COUNTS_STORAGE_KEY)) {
    localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(SEED_COUNTS));
  }
}

// --------------------------------------------------------------------------
// Theme Management
// --------------------------------------------------------------------------
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);

  if (theme === 'light') {
    themeText.textContent = 'DARK';
    themeIconSun.classList.add('hidden');
    themeIconMoon.classList.remove('hidden');
  } else {
    themeText.textContent = 'LIGHT';
    themeIconSun.classList.remove('hidden');
    themeIconMoon.classList.add('hidden');
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

// --------------------------------------------------------------------------
// Authentication & Role-Based Access Control (RBAC)
// --------------------------------------------------------------------------
function checkAuthSession() {
  const savedUserJson = localStorage.getItem(AUTH_STORAGE_KEY);
  if (savedUserJson) {
    try {
      const user = JSON.parse(savedUserJson);
      setUserLoggedIn(user);
    } catch {
      showAuthScreen();
    }
  } else {
    showAuthScreen();
  }
}

function showAuthScreen() {
  authScreen.classList.remove('hidden');
  appScreen.classList.add('hidden');
}

function setUserLoggedIn(user) {
  currentSessionUser = user;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));

  // Update header identity
  userNameDisplayEl.textContent = user.name || user.username || 'Developer';
  userInitialsEl.textContent = (user.name || user.username || 'D').charAt(0).toUpperCase();

  // Role Badge and Access
  const role = user.role || 'user';
  userRoleBadgeEl.textContent = role.toUpperCase();
  userRoleBadgeEl.className = `role-badge ${role}`;

  // Unlock Admin Tab only for Administrator
  if (role === 'admin') {
    navBtnAdmin.classList.remove('hidden');
    renderAdminDashboard();
  } else {
    navBtnAdmin.classList.add('hidden');
    // If currently on admin view, switch back to finder
    if (viewAdmin.classList.contains('active')) {
      switchToTab(navBtnFinder, viewFinder);
    }
  }

  authScreen.classList.add('hidden');
  appScreen.classList.remove('hidden');

  // Load default user profile on initial startup
  if (!currentLoadedUser) {
    const defaultUser = getDefaultProfileUser();
    handleSearch(defaultUser);
  }
}

function logoutUser() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  currentSessionUser = null;
  currentLoadedUser = null;
  showAuthScreen();
}

function getDefaultProfileUser() {
  try {
    const settings = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || '{}');
    return settings.defaultUser || 'octocat';
  } catch {
    return 'octocat';
  }
}

// ==========================================================================
// C. API Integration Layer & Logging
// ==========================================================================

const GITHUB_API_BASE = 'https://api.github.com/users';

async function fetchUserProfile(username) {
  const url = `${GITHUB_API_BASE}/${encodeURIComponent(username)}`;
  const startTime = Date.now();
  let status = 200;

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github.v3+json' }
    });

    status = response.status;
    const duration = `${Date.now() - startTime}ms`;

    // Log query in audit trail
    logSearchAudit(username, status, duration);

    if (response.status === 404) {
      throw new Error('No results found');
    }
    if (response.status === 403 || response.status === 429) {
      throw new Error('GitHub API rate limit exceeded. Try again in an hour.');
    }
    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }

    return await response.json();
  } catch (err) {
    if (status !== 404 && status !== 200) {
      logSearchAudit(username, status || 500, `${Date.now() - startTime}ms`);
    }
    throw err;
  }
}

async function fetchUserRepos(username) {
  const url = `${GITHUB_API_BASE}/${encodeURIComponent(username)}/repos?sort=updated&per_page=5`;
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github.v3+json' }
    });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function checkApiRateLimit() {
  try {
    const res = await fetch('https://api.github.com/rate_limit');
    if (res.ok) {
      const data = await res.json();
      const remaining = data.rate.remaining;
      const limit = data.rate.limit;
      const percent = Math.round((remaining / limit) * 100);

      kpiApiLimit.textContent = `${remaining} / ${limit}`;
      kpiApiBar.style.width = `${percent}%`;
      kpiApiStatus.textContent = remaining > 10 ? 'Quota Healthy' : 'Rate Limit Approaching';
    }
  } catch {
    // Graceful fallback for offline sandbox
    kpiApiLimit.textContent = '60 / 60';
    kpiApiBar.style.width = '100%';
    kpiApiStatus.textContent = 'REST Endpoint Active';
  }
}

function logSearchAudit(targetUsername, statusCode, latency) {
  try {
    const logs = JSON.parse(localStorage.getItem(LOGS_STORAGE_KEY) || '[]');
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

    const newLog = {
      id: Date.now().toString(),
      timestamp: `${dateStr}, ${timeStr}`,
      user: currentSessionUser ? (currentSessionUser.username || 'guest') : 'guest',
      target: targetUsername,
      status: statusCode,
      latency: latency || '150ms'
    };

    logs.unshift(newLog);
    if (logs.length > 50) logs.pop(); // Keep last 50 logs
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));

    // Update Counts
    const counts = JSON.parse(localStorage.getItem(COUNTS_STORAGE_KEY) || '{}');
    counts[targetUsername] = (counts[targetUsername] || 0) + 1;
    localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(counts));

    // Refresh Admin View if active
    if (currentSessionUser && currentSessionUser.role === 'admin') {
      renderAdminDashboard();
    }
  } catch {
    // Non-blocking log failure
  }
}

function setLoading(isLoading) {
  if (isLoading) {
    loadingOverlay.classList.remove('hidden');
    searchBtn.disabled = true;
  } else {
    loadingOverlay.classList.add('hidden');
    searchBtn.disabled = false;
  }
}

function showError(message) {
  searchError.textContent = message;
}

function clearError() {
  searchError.textContent = '';
}

async function handleSearch(username) {
  const trimmed = username.trim();
  if (!trimmed) return;

  clearError();
  setLoading(true);

  try {
    const [userProfile, userRepos] = await Promise.all([
      fetchUserProfile(trimmed),
      fetchUserRepos(trimmed)
    ]);

    currentLoadedUser = userProfile;
    renderProfile(userProfile);
    renderTechStack(userRepos);
    renderRepos(userRepos);
    updateFavoriteButtonState(userProfile.login);
  } catch (err) {
    showError(err.message || 'An error occurred');
  } finally {
    setLoading(false);
  }
}

// ==========================================================================
// D. DOM Rendering Functions
// ==========================================================================

function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return '';
  const day = date.getUTCDate();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

function validateUrl(urlString) {
  const trimmed = urlString.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function renderProfile(user) {
  avatarEl.src = user.avatar_url || '';
  avatarEl.alt = `${user.name || user.login || 'User'}'s avatar`;

  nameEl.textContent = user.name || user.login || 'Not Available';
  usernameEl.textContent = `@${user.login}`;
  usernameEl.href = user.html_url || `https://github.com/${encodeURIComponent(user.login)}`;

  joinedDateEl.textContent = user.created_at ? `Joined ${formatDate(user.created_at)}` : 'Joined date unavailable';

  const bioText = typeof user.bio === 'string' ? user.bio.trim() : '';
  if (bioText) {
    bioEl.textContent = bioText;
    bioEl.classList.remove('bio-empty');
  } else {
    bioEl.textContent = 'This profile has no bio';
    bioEl.classList.add('bio-empty');
  }

  reposCountEl.textContent = Number(user.public_repos ?? 0).toLocaleString();
  followersCountEl.textContent = Number(user.followers ?? 0).toLocaleString();
  followingCountEl.textContent = Number(user.following ?? 0).toLocaleString();

  // Location
  const loc = typeof user.location === 'string' ? user.location.trim() : '';
  if (loc) {
    locationEl.textContent = loc;
    locationItem.classList.remove('not-available');
  } else {
    locationEl.textContent = 'Not Available';
    locationItem.classList.add('not-available');
  }

  // Blog
  const blog = typeof user.blog === 'string' ? user.blog.trim() : '';
  if (blog) {
    blogEl.textContent = blog;
    blogEl.href = validateUrl(blog);
    blogItem.classList.remove('not-available');
  } else {
    blogEl.textContent = 'Not Available';
    blogEl.removeAttribute('href');
    blogItem.classList.add('not-available');
  }

  // Twitter
  const twitter = typeof user.twitter_username === 'string' ? user.twitter_username.trim() : '';
  if (twitter) {
    const handle = twitter.replace(/^@/, '');
    twitterEl.textContent = `@${handle}`;
    twitterEl.href = `https://twitter.com/${encodeURIComponent(handle)}`;
    twitterItem.classList.remove('not-available');
  } else {
    twitterEl.textContent = 'Not Available';
    twitterEl.removeAttribute('href');
    twitterItem.classList.add('not-available');
  }

  // Company
  const company = typeof user.company === 'string' ? user.company.trim() : '';
  if (company) {
    companyEl.textContent = company;
    companyItem.classList.remove('not-available');
  } else {
    companyEl.textContent = 'Not Available';
    companyItem.classList.add('not-available');
  }
}

function renderTechStack(repos) {
  techStackBar.innerHTML = '';
  techStackLegend.innerHTML = '';

  const languageCounts = {};
  let totalValidRepos = 0;

  repos.forEach((repo) => {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      totalValidRepos += 1;
    }
  });

  if (totalValidRepos === 0) {
    techStackSummary.textContent = 'No language data available';
    const emptySeg = document.createElement('div');
    emptySeg.className = 'tech-stack-segment';
    emptySeg.style.width = '100%';
    emptySeg.style.backgroundColor = 'var(--border-color)';
    techStackBar.appendChild(emptySeg);
    return;
  }

  techStackSummary.textContent = `${totalValidRepos} projects analyzed`;

  Object.entries(languageCounts).forEach(([lang, count]) => {
    const percentage = Math.round((count / totalValidRepos) * 100);
    const color = LANGUAGE_COLORS[lang] || '#58a6ff';

    const seg = document.createElement('div');
    seg.className = 'tech-stack-segment';
    seg.style.width = `${percentage}%`;
    seg.style.backgroundColor = color;
    seg.title = `${lang}: ${percentage}%`;
    techStackBar.appendChild(seg);

    const badge = document.createElement('div');
    badge.className = 'tech-legend-item';

    const dot = document.createElement('span');
    dot.className = 'tech-legend-dot';
    dot.style.backgroundColor = color;

    const label = document.createElement('span');
    label.textContent = `${lang} (${percentage}%)`;

    badge.appendChild(dot);
    badge.appendChild(label);
    techStackLegend.appendChild(badge);
  });
}

function renderRepos(repos) {
  reposList.innerHTML = '';

  if (!Array.isArray(repos) || repos.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'no-repos-message';
    emptyMsg.textContent = 'No public repositories';
    reposList.appendChild(emptyMsg);
    return;
  }

  const topRepos = repos.slice(0, 5);

  topRepos.forEach((repo) => {
    const repoCard = document.createElement('article');
    repoCard.className = 'repo-card';

    const repoHeader = document.createElement('div');
    repoHeader.className = 'repo-header';

    const repoLink = document.createElement('a');
    repoLink.className = 'repo-name-link';
    repoLink.href = repo.html_url;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';

    const repoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    repoSvg.setAttribute('class', 'repo-name-icon');
    repoSvg.setAttribute('viewBox', '0 0 16 16');
    repoSvg.setAttribute('width', '14');
    repoSvg.setAttribute('height', '14');
    repoSvg.setAttribute('fill', 'currentColor');
    repoSvg.setAttribute('aria-hidden', 'true');

    const svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svgPath.setAttribute('d', 'M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z');
    repoSvg.appendChild(svgPath);

    const repoNameText = document.createElement('span');
    repoNameText.textContent = repo.name;

    repoLink.appendChild(repoSvg);
    repoLink.appendChild(repoNameText);

    const starsBadge = document.createElement('span');
    starsBadge.className = 'repo-stars-badge';
    const starsCount = Number(repo.stargazers_count ?? 0).toLocaleString();
    starsBadge.textContent = `★ ${starsCount}`;
    starsBadge.title = `${starsCount} stars`;

    repoHeader.appendChild(repoLink);
    repoHeader.appendChild(starsBadge);

    const repoDesc = document.createElement('p');
    repoDesc.className = 'repo-description';
    repoDesc.textContent = repo.description ? repo.description.trim() : 'No description provided.';

    const repoMeta = document.createElement('div');
    repoMeta.className = 'repo-meta';

    if (repo.language) {
      const langBadge = document.createElement('span');
      langBadge.className = 'repo-language';

      const langDot = document.createElement('span');
      langDot.className = 'language-dot';
      langDot.style.backgroundColor = LANGUAGE_COLORS[repo.language] || '#58a6ff';

      const langName = document.createElement('span');
      langName.textContent = repo.language;

      langBadge.appendChild(langDot);
      langBadge.appendChild(langName);
      repoMeta.appendChild(langBadge);
    }

    if (repo.updated_at) {
      const updatedText = document.createElement('span');
      updatedText.className = 'repo-updated';
      updatedText.textContent = `Updated ${formatDate(repo.updated_at)}`;
      repoMeta.appendChild(updatedText);
    }

    repoCard.appendChild(repoHeader);
    repoCard.appendChild(repoDesc);
    repoCard.appendChild(repoMeta);

    reposList.appendChild(repoCard);
  });
}

// --------------------------------------------------------------------------
// Favorites & Bookmarking Management
// --------------------------------------------------------------------------
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  renderFavoritesChips();
}

function toggleFavoriteCurrent() {
  if (!currentLoadedUser) return;
  const username = currentLoadedUser.login;
  let favorites = getFavorites();

  if (favorites.includes(username)) {
    favorites = favorites.filter((u) => u !== username);
  } else {
    favorites.push(username);
  }

  saveFavorites(favorites);
  updateFavoriteButtonState(username);
}

function updateFavoriteButtonState(username) {
  const favorites = getFavorites();
  const isFav = favorites.includes(username);

  if (isFav) {
    btnFavorite.classList.add('active');
    favoriteText.textContent = 'Saved';
  } else {
    btnFavorite.classList.remove('active');
    favoriteText.textContent = 'Bookmark';
  }
}

function renderFavoritesChips() {
  const favorites = getFavorites();
  favoritesChipsContainer.innerHTML = '';

  if (favorites.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'no-chips-hint';
    hint.textContent = 'No saved developers yet';
    favoritesChipsContainer.appendChild(hint);
    return;
  }

  favorites.forEach((user) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip-btn';
    chip.textContent = `★ ${user}`;
    chip.addEventListener('click', () => handleSearch(user));
    favoritesChipsContainer.appendChild(chip);
  });
}

// --------------------------------------------------------------------------
// Developer Comparison Logic
// --------------------------------------------------------------------------
async function handleComparison(e) {
  e.preventDefault();
  const u1 = compareUser1Input.value.trim();
  const u2 = compareUser2Input.value.trim();

  if (!u1 || !u2) {
    compareError.textContent = 'Please enter both usernames to compare.';
    return;
  }

  compareError.textContent = '';
  btnRunCompare.disabled = true;
  btnRunCompare.textContent = 'Comparing...';

  try {
    const [dev1, dev2] = await Promise.all([
      fetchUserProfile(u1),
      fetchUserProfile(u2)
    ]);

    renderComparison(dev1, dev2);
  } catch (err) {
    compareError.textContent = err.message || 'Comparison failed. Check usernames.';
  } finally {
    btnRunCompare.disabled = false;
    btnRunCompare.textContent = 'Run Comparison';
  }
}

function renderComparison(dev1, dev2) {
  compareResults.classList.remove('hidden');

  const score1 = (dev1.followers * 2) + dev1.public_repos;
  const score2 = (dev2.followers * 2) + dev2.public_repos;
  const dev1IsWinner = score1 >= score2;

  compareCard1.className = `compare-dev-card ${dev1IsWinner ? 'winner' : ''}`;
  compareCard1.innerHTML = `
    ${dev1IsWinner ? '<span class="winner-ribbon">⭐ Overall Leader</span>' : ''}
    <div class="compare-dev-header">
      <img src="${dev1.avatar_url}" alt="${dev1.login}" class="compare-avatar" />
      <div class="compare-names">
        <h3>${dev1.name || dev1.login}</h3>
        <a href="${dev1.html_url}" target="_blank">@${dev1.login}</a>
      </div>
    </div>
    <div class="compare-stats-list">
      <div class="compare-stat-row">
        <span class="compare-stat-title">Followers</span>
        <span class="compare-stat-num">${Number(dev1.followers).toLocaleString()}</span>
      </div>
      <div class="compare-stat-row">
        <span class="compare-stat-title">Public Repos</span>
        <span class="compare-stat-num">${Number(dev1.public_repos).toLocaleString()}</span>
      </div>
      <div class="compare-stat-row">
        <span class="compare-stat-title">Following</span>
        <span class="compare-stat-num">${Number(dev1.following).toLocaleString()}</span>
      </div>
      <div class="compare-stat-row">
        <span class="compare-stat-title">Member Since</span>
        <span class="compare-stat-num">${formatDate(dev1.created_at)}</span>
      </div>
    </div>
  `;

  compareCard2.className = `compare-dev-card ${!dev1IsWinner ? 'winner' : ''}`;
  compareCard2.innerHTML = `
    ${!dev1IsWinner ? '<span class="winner-ribbon">⭐ Overall Leader</span>' : ''}
    <div class="compare-dev-header">
      <img src="${dev2.avatar_url}" alt="${dev2.login}" class="compare-avatar" />
      <div class="compare-names">
        <h3>${dev2.name || dev2.login}</h3>
        <a href="${dev2.html_url}" target="_blank">@${dev2.login}</a>
      </div>
    </div>
    <div class="compare-stats-list">
      <div class="compare-stat-row">
        <span class="compare-stat-title">Followers</span>
        <span class="compare-stat-num">${Number(dev2.followers).toLocaleString()}</span>
      </div>
      <div class="compare-stat-row">
        <span class="compare-stat-title">Public Repos</span>
        <span class="compare-stat-num">${Number(dev2.public_repos).toLocaleString()}</span>
      </div>
      <div class="compare-stat-row">
        <span class="compare-stat-title">Following</span>
        <span class="compare-stat-num">${Number(dev2.following).toLocaleString()}</span>
      </div>
      <div class="compare-stat-row">
        <span class="compare-stat-title">Member Since</span>
        <span class="compare-stat-num">${formatDate(dev2.created_at)}</span>
      </div>
    </div>
  `;

  const winnerName = dev1IsWinner ? (dev1.name || dev1.login) : (dev2.name || dev2.login);
  const diffFollowers = Math.abs(dev1.followers - dev2.followers).toLocaleString();
  const diffRepos = Math.abs(dev1.public_repos - dev2.public_repos).toLocaleString();

  compareSummaryBox.innerHTML = `
    <h3 class="compare-verdict-title">🏆 Verdict: ${winnerName} has stronger overall reach</h3>
    <p class="compare-verdict-desc">
      Difference: ${diffFollowers} followers and ${diffRepos} repositories. Both are active contributors in the open-source ecosystem.
    </p>
  `;
}

// ==========================================================================
// E. ADMIN CONTROL CENTER (NEW ADMIN LOGIC)
// ==========================================================================

function initAdminSubTabs() {
  adminSubTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      adminSubTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const targetId = tab.getAttribute('data-tab');
      adminTabContents.forEach((c) => {
        if (c.id === targetId) {
          c.classList.remove('hidden');
          c.classList.add('active');
        } else {
          c.classList.add('hidden');
          c.classList.remove('active');
        }
      });
    });
  });
}

function renderAdminDashboard() {
  renderKpis();
  renderUsersTable();
  renderAuditLogsTable();
  renderLeaderboard();
  loadSettings();
}

function renderKpis() {
  // Total Searches
  const counts = JSON.parse(localStorage.getItem(COUNTS_STORAGE_KEY) || '{}');
  const totalSearches = Object.values(counts).reduce((a, b) => a + b, 0);
  kpiTotalSearches.textContent = totalSearches.toLocaleString();

  // Total Users
  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  kpiTotalUsers.textContent = users.length.toString();
}

function renderUsersTable() {
  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  adminUsersTableBody.innerHTML = '';

  users.forEach((user) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td><strong>${user.name}</strong></td>
      <td><code>@${user.username}</code></td>
      <td><span class="role-pill ${user.role}">${user.role.toUpperCase()}</span></td>
      <td><span class="status-badge ${user.status}">${user.status.toUpperCase()}</span></td>
      <td>${user.joined || 'Recent'}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn-tbl-action" onclick="toggleUserRole('${user.id}')" title="Toggle Admin/User Role">
            ${user.role === 'admin' ? 'Make User' : 'Promote Admin'}
          </button>
          <button type="button" class="btn-tbl-action" onclick="toggleUserStatus('${user.id}')" title="Block/Unblock Access">
            ${user.status === 'active' ? 'Suspend' : 'Activate'}
          </button>
          <button type="button" class="btn-tbl-action danger" onclick="deleteUser('${user.id}')" title="Delete Account">
            Delete
          </button>
        </div>
      </td>
    `;

    adminUsersTableBody.appendChild(tr);
  });
}

window.toggleUserRole = function(userId) {
  let users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  users = users.map((u) => {
    if (u.id === userId) {
      return { ...u, role: u.role === 'admin' ? 'user' : 'admin' };
    }
    return u;
  });
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  renderUsersTable();
};

window.toggleUserStatus = function(userId) {
  let users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  users = users.map((u) => {
    if (u.id === userId) {
      return { ...u, status: u.status === 'active' ? 'blocked' : 'active' };
    }
    return u;
  });
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  renderUsersTable();
};

window.deleteUser = function(userId) {
  if (confirm('Are you sure you want to delete this account?')) {
    let users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    users = users.filter((u) => u.id !== userId);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    renderAdminDashboard();
  }
};

function renderAuditLogsTable() {
  const logs = JSON.parse(localStorage.getItem(LOGS_STORAGE_KEY) || '[]');
  adminLogsTableBody.innerHTML = '';

  if (logs.length === 0) {
    adminLogsTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">No audit records available</td></tr>';
    return;
  }

  logs.forEach((log) => {
    const tr = document.createElement('tr');
    const isOk = log.status === 200;

    tr.innerHTML = `
      <td><span style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary);">${log.timestamp}</span></td>
      <td><strong>${log.user}</strong></td>
      <td><code>@${log.target}</code></td>
      <td><span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">/users/${log.target}</span></td>
      <td>
        <span class="status-badge ${isOk ? 'active' : 'blocked'}">
          ${log.status} ${isOk ? 'OK' : 'FAIL'} (${log.latency || '200ms'})
        </span>
      </td>
    `;

    adminLogsTableBody.appendChild(tr);
  });
}

function renderLeaderboard() {
  const counts = JSON.parse(localStorage.getItem(COUNTS_STORAGE_KEY) || '{}');
  adminLeaderboardContainer.innerHTML = '';

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  if (sorted.length === 0) {
    adminLeaderboardContainer.innerHTML = '<p style="color: var(--text-muted); font-style: italic;">No search data recorded yet.</p>';
    return;
  }

  sorted.slice(0, 6).forEach(([user, count], index) => {
    const card = document.createElement('div');
    card.className = 'leader-card';
    card.style.cursor = 'pointer';
    card.innerHTML = `
      <div class="leader-info">
        <strong>@${user}</strong>
        <span>${count} total searches</span>
      </div>
      <span class="leader-rank">#${index + 1}</span>
    `;
    card.addEventListener('click', () => {
      switchToTab(navBtnFinder, viewFinder);
      searchInput.value = user;
      handleSearch(user);
    });
    adminLeaderboardContainer.appendChild(card);
  });
}

function loadSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || '{}');
    settingDefaultUser.value = settings.defaultUser || 'octocat';
    const isCompareActive = settings.compareEnabled !== false;
    btnToggleCompareFeature.textContent = isCompareActive ? 'Enabled (Active)' : 'Disabled';
    btnToggleCompareFeature.className = `btn btn-sm ${isCompareActive ? 'btn-primary' : 'btn-secondary'}`;
  } catch {
    // Default fallback
  }
}

// ==========================================================================
// F. Event Listeners & Navigation
// ==========================================================================

function switchToTab(activeBtn, activeView) {
  [navBtnFinder, navBtnCompare, navBtnAdmin].forEach((btn) => btn.classList.remove('active'));
  [viewFinder, viewCompare, viewAdmin].forEach((view) => {
    view.classList.remove('active');
    view.classList.add('hidden');
  });

  activeBtn.classList.add('active');
  activeView.classList.remove('hidden');
  activeView.classList.add('active');
}

// Navigation View Tabs
navBtnFinder.addEventListener('click', () => switchToTab(navBtnFinder, viewFinder));
navBtnCompare.addEventListener('click', () => switchToTab(navBtnCompare, viewCompare));
navBtnAdmin.addEventListener('click', () => {
  if (!currentSessionUser || currentSessionUser.role !== 'admin') {
    alert('Access Denied: Administrative credentials required.');
    return;
  }
  switchToTab(navBtnAdmin, viewAdmin);
  renderAdminDashboard();
});

// Auth Tab Switching
tabLogin.addEventListener('click', () => {
  tabLogin.classList.add('active');
  tabAdminLogin.classList.remove('active');
  tabRegister.classList.remove('active');
  loginForm.classList.remove('hidden');
  adminLoginForm.classList.add('hidden');
  registerForm.classList.add('hidden');
});

tabAdminLogin.addEventListener('click', () => {
  tabAdminLogin.classList.add('active');
  tabLogin.classList.remove('active');
  tabRegister.classList.remove('active');
  adminLoginForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  registerForm.classList.add('hidden');
});

tabRegister.addEventListener('click', () => {
  tabRegister.classList.add('active');
  tabLogin.classList.remove('active');
  tabAdminLogin.classList.remove('active');
  registerForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  adminLoginForm.classList.add('hidden');
});

// 1-Click User Demo Login
btnDemoLogin.addEventListener('click', () => {
  setUserLoggedIn({
    id: 'user_demo',
    name: 'Muskan Sonar',
    username: 'muskan',
    email: 'muskan@college.edu',
    role: 'user'
  });
});

// 1-Click Admin Demo Login
btnDemoAdmin.addEventListener('click', () => {
  setUserLoggedIn({
    id: 'admin_demo',
    name: 'Muskan Sonar (Admin)',
    username: 'admin',
    email: 'admin@devfinder.io',
    role: 'admin'
  });
});

// User Sign In Submit
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = loginUsernameInput.value.trim().toLowerCase();
  const password = loginPasswordInput.value.trim();

  if (!username || !password) {
    loginError.textContent = 'Please enter both username and password.';
    return;
  }

  loginError.textContent = '';

  // Check if registered user exists
  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const found = users.find((u) => u.username.toLowerCase() === username);

  if (found) {
    if (found.status === 'blocked') {
      loginError.textContent = 'Access Suspended: Contact system administrator.';
      return;
    }
    setUserLoggedIn(found);
  } else {
    // Authenticate as normal user
    setUserLoggedIn({
      id: Date.now().toString(),
      name: username.charAt(0).toUpperCase() + username.slice(1),
      username: username,
      role: 'user'
    });
  }
});

// Admin Sign In Submit
adminLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const adminId = adminUsernameInput.value.trim().toLowerCase();
  const adminKey = adminPasswordInput.value.trim();

  if (!adminId || !adminKey) {
    adminLoginError.textContent = 'Please enter administrative ID and security key.';
    return;
  }

  // Verify Admin credentials
  if ((adminId === 'admin' || adminId === 'muskan') && adminKey === 'admin123') {
    adminLoginError.textContent = '';
    setUserLoggedIn({
      id: 'admin_master',
      name: 'Muskan Sonar (Admin)',
      username: 'admin',
      role: 'admin'
    });
  } else {
    adminLoginError.textContent = 'Invalid administrator credentials. (Hint: admin / admin123)';
  }
});

// Register Submit
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = regNameInput.value.trim();
  const username = regUsernameInput.value.trim();
  const password = regPasswordInput.value.trim();

  if (!name || !username || !password) {
    regError.textContent = 'All fields are required.';
    return;
  }
  if (password.length < 4) {
    regError.textContent = 'Password must be at least 4 characters.';
    return;
  }

  regError.textContent = '';

  const newUser = {
    id: Date.now().toString(),
    name: name,
    username: username,
    role: 'user',
    status: 'active',
    joined: 'Just Now'
  };

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  setUserLoggedIn(newUser);
});

// Logout
btnLogout.addEventListener('click', logoutUser);

// Search Form
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const query = searchInput.value.trim();
  if (!query) {
    searchInput.focus();
    return;
  }
  handleSearch(query);
});

searchInput.addEventListener('input', () => {
  if (searchError.textContent) clearError();
});

// Quick Chips delegation
quickChipsContainer.addEventListener('click', (e) => {
  const chipBtn = e.target.closest('.chip-btn');
  if (chipBtn && chipBtn.dataset.user) {
    searchInput.value = chipBtn.dataset.user;
    handleSearch(chipBtn.dataset.user);
  }
});

// Toolbar: Favorite / Bookmark
btnFavorite.addEventListener('click', toggleFavoriteCurrent);

// Toolbar: Export PDF / Print
btnPrint.addEventListener('click', () => {
  window.print();
});

// Toolbar: Copy Profile Link
btnCopyUrl.addEventListener('click', () => {
  if (!currentLoadedUser) return;
  const url = currentLoadedUser.html_url || `https://github.com/${currentLoadedUser.login}`;
  navigator.clipboard.writeText(url).then(() => {
    copyUrlText.textContent = 'Copied!';
    setTimeout(() => {
      copyUrlText.textContent = 'Copy Link';
    }, 2000);
  });
});

// Compare Form Submit
compareForm.addEventListener('submit', handleComparison);

// Theme Toggle
themeToggleBtn.addEventListener('click', toggleTheme);

// Admin Action: Show/Hide Add User Form
btnShowAddUser.addEventListener('click', () => {
  addUserCard.classList.toggle('hidden');
});
btnCancelAddUser.addEventListener('click', () => {
  addUserCard.classList.add('hidden');
});

// Admin Action: Add New User Form Submit
adminAddUserForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = newUserName.value.trim();
  const username = newUserUsername.value.trim();
  const role = newUserRole.value;

  if (!name || !username) return;

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  users.push({
    id: Date.now().toString(),
    name: name,
    username: username,
    role: role,
    status: 'active',
    joined: 'Just Now'
  });

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  addUserCard.classList.add('hidden');
  newUserName.value = '';
  newUserUsername.value = '';
  renderAdminDashboard();
});

// Admin Action: Clear Logs
btnClearLogs.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear the entire search audit trail?')) {
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify([]));
    renderAuditLogsTable();
  }
});

// Admin Action: Save Default User
btnSaveDefaultUser.addEventListener('click', () => {
  const user = settingDefaultUser.value.trim() || 'octocat';
  const settings = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || '{}');
  settings.defaultUser = user;
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  alert(`Default startup profile saved: @${user}`);
});

// Admin Action: Toggle Compare Feature
btnToggleCompareFeature.addEventListener('click', () => {
  const settings = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || '{}');
  const currentState = settings.compareEnabled !== false;
  settings.compareEnabled = !currentState;
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));

  if (!settings.compareEnabled) {
    navBtnCompare.classList.add('hidden');
  } else {
    navBtnCompare.classList.remove('hidden');
  }
  loadSettings();
});

// Admin Action: Export Telemetry JSON
btnExportTelemetry.addEventListener('click', () => {
  const exportData = {
    exportDate: new Date().toISOString(),
    auditLogs: JSON.parse(localStorage.getItem(LOGS_STORAGE_KEY) || '[]'),
    registeredUsers: JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]'),
    searchMetrics: JSON.parse(localStorage.getItem(COUNTS_STORAGE_KEY) || '{}')
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `devfinder_audit_export_${Date.now()}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
});

// Admin Action: Factory Reset
btnFactoryReset.addEventListener('click', () => {
  if (confirm('WARNING: This will reset all accounts, audit trails, and search metrics to seed defaults. Proceed?')) {
    localStorage.removeItem(USERS_STORAGE_KEY);
    localStorage.removeItem(LOGS_STORAGE_KEY);
    localStorage.removeItem(COUNTS_STORAGE_KEY);
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
    initSeedData();
    renderAdminDashboard();
    alert('System reset to default seed state.');
  }
});

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', initApp);
