const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let updateWelcomeParallax = () => {};
let updateWelcomeVideo = () => {};
const REACTION_EMOJIS = { 'thumbs-up': '👍', applause: '👏', heart: '❤️', laugh: '😂', surprised: '😮', sad: '😢', celebrate: '🎉', pray: '🙏' };

const premiumIconPaths = {
  'arrow-up-right': '<path d="M5 19 19 5M8 5h11v11"/>',
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5m6-6-6 6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 3.7 2c-.9.6-1.4 1.1-1.4 2.2M12 16.5h.01"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  send: '<path d="m4 4 16 8-16 8 3-8-3-8Zm3 8h13"/>',
  paperclip: '<path d="m8 12 6.8-6.8a3 3 0 0 1 4.2 4.2L10.5 18a4 4 0 0 1-5.7-5.7L14 3"/>',
  pen: '<path d="m4 20 4.2-1 9.9-9.9a2.1 2.1 0 0 0-3-3L5.2 16 4 20ZM13.5 7.5l3 3"/>',
  eraser: '<path d="m7 16-3-3 8.5-8.5a2.1 2.1 0 0 1 3 0l3 3L10 16H7Zm3 0 4 4h6"/>',
  trash: '<path d="M4 7h16M10 11v5m4-5v5M9 7V4h6v3m-9 0 1 13h10l1-13"/>',
  grid: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 4v16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>',
  hand: '<path d="M8 11V6a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-5a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v4c0 4.4-2.5 7-7 7h-1.5c-2 0-3.3-.8-4.5-2.5L5.5 14a1.8 1.8 0 0 1 2.5-2.5Z"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><rect x="5" y="13" width="14" height="7" rx="3.2"/>',
  sparkles: '<path d="m12 3 1.2 4.8L18 9l-4.8 1.2L12 15l-1.2-4.8L6 9l4.8-1.2L12 3ZM19 15l.6 2.4L22 18l-2.4.6L19 21l-.6-2.4L16 18l2.4-.6L19 15Z"/>',
  'thumbs-up': '<path d="M7 10v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3Zm0 10h8.3a2 2 0 0 0 1.9-1.4l2.1-6A2 2 0 0 0 17.4 10H14l.6-3.2A2.4 2.4 0 0 0 12.2 4L7 10v10Z"/>',
  applause: '<path d="m8 12 2.4-6.7a1.5 1.5 0 0 1 2.8 1L12 10l2.7-4.8a1.5 1.5 0 0 1 2.6 1.5l-2.1 4 2.2-2.4a1.5 1.5 0 0 1 2.2 2l-4.3 5.1a5 5 0 0 1-3.8 1.8H8M4 11v8m-1 0h5"/>',
  heart: '<path d="M20.8 8.7c0 5.5-8.8 10.3-8.8 10.3S3.2 14.2 3.2 8.7A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.3Z"/>',
  laugh: '<circle cx="12" cy="12" r="9"/><path d="M8 14.5c1 1.5 2.3 2.2 4 2.2s3-.7 4-2.2M8.5 9.5h.01M15.5 9.5h.01"/>',
  line: '<path d="M5 19 19 5"/>',
  rectangle: '<rect x="4" y="5" width="16" height="14" rx="1"/>',
  circle: '<circle cx="12" cy="12" r="7.5"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  message: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-9.5A7.5 7.5 0 0 1 10.5 4H12a8 8 0 0 1 8 7.5Z"/><path d="M8 11h8M8 14h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Z"/><path d="M13 3v7h7"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/>',
  'mic-off': '<path d="M9 9V6a3 3 0 0 1 5.8-1M15 10v2a3 3 0 0 1-5.4 1.8M5 11a7 7 0 0 0 11.6 5.3M19 11a7 7 0 0 1-.4 2.3M12 18v3m-4 0h8M3 3l18 18"/>',
};

function premiumIcon(name) {
  const path = premiumIconPaths[name];
  return path ? `<svg class="premium-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>` : '';
}

function upgradePremiumIcons() {
  const groups = {
    '.button-arrow': 'arrow-up-right', '.button-play': 'play', '.quick-action>b': 'arrow-up-right',
    '.link-button span': 'arrow-right', '.tip-link b': 'arrow-up-right', '.event-join span': 'arrow-up-right',
    '.date-button span': 'arrow-up-right', '.button-white-outline span': 'arrow-up-right',
    '.welcome-primary-action > span[aria-hidden="true"], .welcome-secondary-action > span[aria-hidden="true"]': 'arrow-up-right', '.welcome-assurance > span': 'check',
    '.topbar-invite > span': 'plus', '.add-person': 'plus', '.attach-button': 'paperclip', '.send-button': 'send',
    '.back-home': 'arrow-left', '.aside-close': 'x', '.modal-close': 'x', '.board-close': 'x',
    '.chat-more': 'more', '.workspace-more': 'more', '.profile-dots': 'more', '.help-button': 'help',
    '.security-icon': 'lock', '.mini-lock': 'lock', '.people-lock': 'lock', '.chat-encryption span': 'lock', '.secure-pill > span': 'lock',
    '.board-icon': 'grid', '#board-pen': 'pen', '#board-erase': 'eraser', '#board-clear': 'trash',
    '.quick-icon-green': 'video', '.quick-icon-lilac': 'pen', '.quick-icon-peach': 'file', '.chat-welcome-icon': 'message',
    '.quick-spark': 'calendar', '.modal-icon': 'info', '.security-check, .security-list > div > span': 'check',
    '.plus-icon, .new-meeting-button .plus-icon': 'plus', '.home-intro .wave': 'video',
    '.nav-label-spaced > button': 'plus',
    '.upcoming-card-icon': 'calendar', '.board-hint > span': 'info',
    '#meeting-security > b': 'check',
    '#invite-modal .modal-icon': 'arrow-up-right', '#profile-modal .modal-icon': 'person',
    '#join-modal .modal-icon': 'arrow-right', '#leave-modal .modal-icon': 'arrow-left',
  };
  for (const [selector, name] of Object.entries(groups)) {
    $$(selector).forEach((element) => {
      if (!element.querySelector('.premium-icon')) element.innerHTML = premiumIcon(name);
    });
  }
  const localPlaceholder = $('#local-placeholder .tile-person');
  if (localPlaceholder) localPlaceholder.outerHTML = `<span class="premium-avatar-placeholder" aria-hidden="true">${premiumIcon('person')}</span>`;
  const emptyIllustration = $('.empty-illustration');
  if (emptyIllustration) emptyIllustration.innerHTML = premiumIcon('person');
}
const state = {
  user: null, csrfToken: '', authMode: 'register', currentPage: 'home', room: null, pendingRoom: null, socket: null,
  resetToken: '',
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
  peerId: '', localStream: null, screenStream: null, connections: new Map(), remotePeers: new Map(),
  pollTimer: null, presenceTimer: null, clockTimer: null, startedAt: 0, micOn: true, cameraOn: true,
  statsTimer: null, statsRunning: false, recoveryTimers: new Map(), recoveryAttempts: new Map(),
  chatOpen: true, activeTab: 'chat', unread: false, screenSharing: false, boardDrawing: false,
  modalTrigger: null, whiteboardTrigger: null,
  boardColor: '#456b4a', boardWidth: 3, boardTool: 'pen', boardErase: false, boardGrid: true, boardStrokes: [], boardRedo: [], boardSelection: null, fileTransfers: new Map(),
  lobbyStream: null, lobbyAudioContext: null, lobbyMeterFrame: 0, lobbyReady: false, lobbyPreparing: false, lobbyRequestId: 0,
  waiting: false, waitingPoll: null, admissionResolver: null, waitingParticipants: [], waitingListLoading: false,
  handRaised: false, reactionTimer: null, socketRoomReady: false, recording: false, recorder: null, recordingChunks: [], recordingCanvas: null, recordingFrame: 0, transcript: '', speechRecognition: null,
};

function toast(message, kind = 'success') {
  const node = document.createElement('div');
  node.className = `toast ${kind === 'error' ? 'error' : ''}`;
  node.textContent = message;
  $('#toast-region').append(node);
  window.setTimeout(() => node.remove(), 3400);
}

function setBusy(button, busy) {
  if (!button) return;
  button.disabled = busy;
  button.classList.toggle('is-loading', busy);
  if (busy) button.setAttribute('aria-busy', 'true');
  else button.removeAttribute('aria-busy');
}

async function api(path, options = {}) {
  const method = options.method || 'GET';
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) };
  const csrfExempt = ['/api/auth/login', '/api/auth/register', '/api/auth/verify-email', '/api/auth/resend-verification', '/api/auth/forgot-password', '/api/auth/reset-password', '/api/guest/session'];
  if (method !== 'GET' && state.csrfToken && !csrfExempt.includes(path)) headers['X-CSRF-Token'] = state.csrfToken;
  const response = await fetch(path, { ...options, method, headers, credentials: 'same-origin' });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || `Request failed (${response.status})`);
  if (result.csrfToken) state.csrfToken = result.csrfToken;
  return result;
}

function showAuth(mode = 'register') {
  $('#welcome-view').hidden = true;
  $('#auth-view').hidden = false;
  $('#app-view').hidden = true;
  setAuthMode(mode);
  updateAuthVideo();
  window.scrollTo(0, 0);
  updateWelcomeParallax();
  updateWelcomeVideo();
  requestAnimationFrame(() => $('#auth-title')?.focus({ preventScroll: true }));
}

function showWelcome(focus = false) {
  $('#welcome-view').hidden = false;
  $('#auth-view').hidden = true;
  $('#app-view').hidden = true;
  updateAuthVideo();
  window.scrollTo(0, 0);
  updateWelcomeParallax();
  updateWelcomeVideo();
  if (focus) requestAnimationFrame(() => $('#welcome-title')?.focus({ preventScroll: true }));
}

function pageFromPath() {
  const route = location.pathname.replace(/\/+$/, '').toLowerCase();
  return route === '/admin' || route === '/admin/setup' ? 'admin' : 'home';
}

function updateAuthVideo(reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')) {
  const video = $('.auth-art-video');
  if (!video) return;
  if ($('#auth-view').hidden || reducedMotion?.matches) {
    video.pause();
    return;
  }
  video.play()?.catch?.(() => {});
}

function showApp(page = pageFromPath()) {
  $('#welcome-view').hidden = true;
  $('#auth-view').hidden = true;
  $('#app-view').hidden = false;
  updateAuthVideo();
  updateWelcomeParallax();
  updateWelcomeVideo();
  $('#profile-name').textContent = state.user.name;
  $('#profile-avatar').textContent = state.user.initials;
  $('#topbar-avatar').textContent = state.user.initials;
  $('#admin-nav').hidden = state.user.role !== 'admin';
  $('#greeting-name').textContent = state.user.name.split(' ')[0];
  $('#home-date').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()).toUpperCase();
  renderPage(page);
  refreshWorkspaceRooms();
  refreshServiceHealth();
}

async function refreshServiceHealth() {
  const label = $('#service-status');
  const wrapper = $('#service-status-wrap');
  if (!label || !wrapper) return;
  try {
    const result = await api('/api/health');
    label.textContent = result.ok ? 'Workspace online' : 'Workspace unavailable';
    wrapper.classList.toggle('status-offline', !result.ok);
  } catch {
    label.textContent = 'Connection unavailable';
    wrapper.classList.add('status-offline');
  }
}

function setAuthMode(mode) {
  state.authMode = mode;
  const register = mode === 'register';
  const login = mode === 'login';
  const forgot = mode === 'forgot';
  const reset = mode === 'reset';
  const titles = { register: 'Create your account', login: 'Welcome back', forgot: 'Reset your password', reset: 'Choose a new password' };
  const subtitles = {
    register: 'Start making room for better conversations.',
    login: 'Sign in and pick up where you left off.',
    forgot: 'Reset links go to verified accounts. If you still need to verify your email, use the resend link below.',
    reset: 'Choose a new password for your Meeting account.',
  };
  $('#auth-title').textContent = titles[mode] || titles.login;
  $('#auth-subtitle').textContent = subtitles[mode] || subtitles.login;
  $('#auth-submit-label').textContent = ({ register: 'Create account', login: 'Sign in', forgot: 'Send reset link', reset: 'Save new password' })[mode] || 'Sign in';
  const authTopLabel = $('#auth-top-label');
  if (authTopLabel) authTopLabel.textContent = register ? 'Already have an account?' : (login ? 'New to Meeting?' : 'Remembered your password?');
  $('#auth-mode-toggle').textContent = register ? 'Sign in' : (login ? 'Create account' : 'Back to sign in');
  $('#auth-mode-toggle').hidden = false;
  $('#name-field').hidden = !register;
  $('#email-field').hidden = reset;
  $('#password-field').hidden = forgot;
  $('#confirm-password-field').hidden = !reset;
  $('#auth-help').hidden = !(login || forgot);
  $('#forgot-password-link').hidden = !login;
  $('#guest-join-form').hidden = reset;
  $('.guest-divider').hidden = reset;
  $('#auth-form [name="name"]').required = register;
  $('#auth-form [name="email"]').required = !reset;
  const password = $('#auth-form [name="password"]');
  password.required = !forgot;
  password.autocomplete = register || reset ? 'new-password' : 'current-password';
  password.placeholder = register || reset ? 'At least 10 characters' : 'Your password';
  password.minLength = register || reset ? 10 : 1;
  $('#auth-form [name="confirmPassword"]').required = reset;
  $('#auth-error').textContent = '';
  $('#auth-status').hidden = true;
  $('#auth-status').textContent = '';
}

async function enterWithAuth(endpoint, data = {}) {
  const result = await api(endpoint, { method: 'POST', body: JSON.stringify(data) });
  state.user = result.user;
  state.csrfToken = result.csrfToken;
  showApp();
  const roomId = new URLSearchParams(location.search).get('room');
  if (roomId) { history.replaceState(null, '', '/'); await joinRoom(roomId); }
}

function setAuthStatus(message, kind = 'success') {
  const status = $('#auth-status');
  status.textContent = message;
  status.classList.toggle('error', kind === 'error');
  status.hidden = !message;
}

async function joinAsGuest(name, roomId) {
  const result = await api('/api/guest/session', { method: 'POST', body: JSON.stringify({ name, roomId }) });
  state.user = result.user;
  state.csrfToken = result.csrfToken;
  history.replaceState(null, '', '/');
  showApp();
  await joinRoom(roomId);
}

function renderPage(page) {
  if (page === 'admin' && state.user?.role !== 'admin') {
    toast('You do not have access to the admin dashboard.', 'error');
    page = 'home';
  }
  leaveCurrentPage();
  state.currentPage = page;
  const pagePath = page === 'admin' ? '/admin' : '/';
  if (location.pathname !== pagePath) history.replaceState(null, '', pagePath);
  $('#home-page').hidden = page !== 'home';
  $('#meeting-page').hidden = page !== 'meeting';
  $('#secondary-page').hidden = page === 'home' || page === 'meeting';
  $('#secondary-page').classList.toggle('admin-view', page === 'admin');
  document.body.classList.toggle('meeting-active', page === 'meeting');
  $$('.nav-item').forEach((item) => {
    const isCurrent = item.dataset.view === page;
    item.classList.toggle('active', isCurrent);
    if (isCurrent) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  if (page === 'meeting') $('#breadcrumb-page').textContent = 'In a meeting';
  else if (page === 'home') $('#breadcrumb-page').textContent = 'Dashboard';
  else {
    const labels = { meetings: ['Meetings', 'Rooms your teammates are in right now.'], history: ['History', 'Rooms you have started or joined.'], files: ['Files', 'Everything your team has shared in one place.'], whiteboards: ['Whiteboard', 'A shared space to shape ideas together.'], settings: ['Settings', 'Manage your account and appearance.'], admin: ['Admin dashboard', 'Workspace usage, accounts, and meeting activity.'] };
    const [title, description] = labels[page] || ['Home', ''];
    $('#breadcrumb-page').textContent = title;
    $('#secondary-title').textContent = title;
    $('#secondary-description').textContent = description;
    renderSecondary(page);
  }
}

function leaveCurrentPage() {
  if (state.currentPage === 'meeting' && state.room) teardownMeeting();
}


function renderSecondary(page) {
  const root = $('#secondary-content');
  root.replaceChildren();
  if (page === 'admin') {
    renderAdminDashboard(root);
    return;
  }
  if (page === 'settings') {
    renderSettings(root);
    return;
  }
  const card = document.createElement('div');
  card.className = 'secondary-card';
  if (page === 'meetings' || page === 'history') {
    const history = document.createElement('div');
    history.id = 'meeting-history';
    history.append(makeEmptyState('Loading your rooms…', 'Your meetings will appear here.'));
    card.append(history);
    root.append(card);
    loadRoomHistory(history, { activeOnly: page === 'meetings' });
  } else if (page === 'files') {
    root.append(card);
    loadSharedFileLibrary(card);
  } else {
    card.append(makeEmptyState('Give your ideas somewhere to land.', 'Open a shared board in any meeting and start sketching together.', 'Start a meeting and open the board', 'board'));
    root.append(card);
  }
}

function renderSettings(container) {
  const grid = document.createElement('div');
  grid.className = 'settings-grid';

  const account = document.createElement('section');
  account.className = 'settings-card';
  const accountEyebrow = document.createElement('span');
  accountEyebrow.className = 'eyebrow';
  accountEyebrow.textContent = 'ACCOUNT';
  const accountTitle = document.createElement('h2');
  accountTitle.textContent = 'Your profile';
  const accountDetails = document.createElement('div');
  accountDetails.className = 'settings-account';
  const avatar = document.createElement('span');
  avatar.className = 'avatar avatar-mint settings-avatar';
  avatar.textContent = state.user?.initials || 'ME';
  const identity = document.createElement('div');
  identity.className = 'settings-identity';
  const name = document.createElement('strong');
  name.textContent = state.user?.name || 'Guest participant';
  const email = document.createElement('small');
  email.textContent = state.user?.guest ? 'Guest access · no account required' : (state.user?.email || '');
  identity.append(name, email);
  accountDetails.append(avatar, identity);
  const signOutButton = document.createElement('button');
  signOutButton.className = 'button button-quiet settings-signout';
  signOutButton.type = 'button';
  signOutButton.textContent = 'Sign out';
  signOutButton.addEventListener('click', () => signOut());
  account.append(accountEyebrow, accountTitle, accountDetails, signOutButton);

  const appearance = document.createElement('section');
  appearance.className = 'settings-card';
  const appearanceEyebrow = document.createElement('span');
  appearanceEyebrow.className = 'eyebrow';
  appearanceEyebrow.textContent = 'PREFERENCES';
  const appearanceTitle = document.createElement('h2');
  appearanceTitle.textContent = 'Appearance';
  const appearanceRow = document.createElement('div');
  appearanceRow.className = 'settings-appearance-row';
  const appearanceCopy = document.createElement('div');
  appearanceCopy.className = 'settings-identity';
  const appearanceLabel = document.createElement('strong');
  appearanceLabel.textContent = 'Color theme';
  const appearanceDescription = document.createElement('small');
  appearanceDescription.textContent = 'Choose a comfortable look for your workspace.';
  appearanceCopy.append(appearanceLabel, appearanceDescription);
  const themeToggle = document.createElement('button');
  themeToggle.className = 'theme-toggle settings-theme-toggle';
  themeToggle.type = 'button';
  themeToggle.dataset.themeToggle = '';
  themeToggle.setAttribute('aria-label', 'Toggle light and dark themes');
  const themeToggleIcon = document.createElement('span');
  themeToggleIcon.className = 'theme-toggle-icon';
  themeToggleIcon.dataset.themeIcon = '';
  themeToggleIcon.setAttribute('aria-hidden', 'true');
  const themeToggleLabel = document.createElement('span');
  themeToggleLabel.className = 'theme-toggle-label';
  themeToggleLabel.dataset.themeLabel = '';
  themeToggle.append(themeToggleIcon, themeToggleLabel);
  themeToggle.addEventListener('click', () => window.MeetingTheme?.toggle());
  appearanceRow.append(appearanceCopy, themeToggle);
  window.MeetingTheme?.sync(appearanceRow);
  appearance.append(appearanceEyebrow, appearanceTitle, appearanceRow);

  grid.append(account, appearance);
  container.append(grid);
}

function renderAdminDashboard(container) {
  const dashboard = document.createElement('div');
  dashboard.className = 'admin-dashboard';
  dashboard.innerHTML = `
    <div class="admin-metrics" aria-label="Workspace metrics">
      <article class="admin-metric"><span>Total accounts</span><strong data-admin-metric="totalUsers">—</strong><small>Registered member accounts</small></article>
      <article class="admin-metric"><span>Active users</span><strong data-admin-metric="activeUsers">—</strong><small>Users with a current session</small></article>
      <article class="admin-metric"><span>Pending verification</span><strong data-admin-metric="pendingVerifications">—</strong><small>Accounts awaiting email confirmation</small></article>
      <article class="admin-metric"><span>Meeting rooms</span><strong data-admin-metric="totalRooms">—</strong><small>Saved room history</small></article>
      <article class="admin-metric"><span>Live rooms</span><strong data-admin-metric="activeRooms">—</strong><small>Rooms with participants now</small></article>
      <article class="admin-metric"><span>Participants</span><strong data-admin-metric="liveParticipants">—</strong><small>Connected room members</small></article>
    </div>
    <div class="admin-toolbar"><p data-admin-error role="alert" hidden></p><span data-admin-updated>Loading workspace data…</span><button class="link-button" type="button" data-admin-refresh>Refresh data ↻</button></div>
    <section class="admin-card">
      <div class="admin-card-heading"><div><span class="eyebrow">ACCESS OVERVIEW</span><h2>Accounts</h2></div><div class="admin-card-actions"><span class="admin-count" data-admin-user-count>—</span><button class="admin-export" type="button" data-admin-export-users>Export CSV</button></div></div>
      <p class="admin-access-help">Grant or revoke admin access for registered accounts. Email verification is required to grant access, and role changes end the account's active sessions.</p>
      <div class="admin-filters"><label class="admin-search"><span class="visually-hidden">Search accounts</span><input type="search" data-admin-account-search placeholder="Search name or email" autocomplete="off"></label><label class="admin-select-label"><span class="visually-hidden">Filter accounts</span><select data-admin-account-filter><option value="all">All accounts</option><option value="admin">Admins</option><option value="active">Active now</option><option value="pending">Needs verification</option></select></label></div>
      <div class="admin-table-wrap"><table><thead><tr><th>Account</th><th>Role</th><th>Verification</th><th>Joined</th><th>Last sign-in</th><th>Sessions</th><th>Rooms</th><th>Admin access</th></tr></thead><tbody data-admin-users><tr><td colspan="8">Loading accounts…</td></tr></tbody></table></div>
    </section>
    <section class="admin-card">
      <div class="admin-card-heading"><div><span class="eyebrow">ROOM ACTIVITY</span><h2>Recent meetings</h2></div><div class="admin-card-actions"><span class="admin-count">Latest 25</span><button class="admin-export" type="button" data-admin-export-rooms>Export CSV</button></div></div>
      <div class="admin-filters"><label class="admin-search"><span class="visually-hidden">Search meeting rooms</span><input type="search" data-admin-room-search placeholder="Search room, code, or owner" autocomplete="off"></label><label class="admin-select-label"><span class="visually-hidden">Filter meeting rooms</span><select data-admin-room-filter><option value="all">All rooms</option><option value="live">Live now</option><option value="quiet">Quiet</option></select></label></div>
      <div class="admin-table-wrap"><table><thead><tr><th>Room</th><th>Owner</th><th>Created</th><th>Members</th><th>Status</th></tr></thead><tbody data-admin-rooms><tr><td colspan="5">Loading rooms…</td></tr></tbody></table></div>
    </section>`;
  container.append(dashboard);
  dashboard.querySelector('[data-admin-refresh]').addEventListener('click', () => loadAdminOverview(dashboard));
  dashboard.querySelector('[data-admin-account-search]').addEventListener('input', () => renderAdminRows(dashboard, dashboard.adminOverview));
  dashboard.querySelector('[data-admin-account-filter]').addEventListener('change', () => renderAdminRows(dashboard, dashboard.adminOverview));
  dashboard.querySelector('[data-admin-room-search]').addEventListener('input', () => renderAdminRows(dashboard, dashboard.adminOverview));
  dashboard.querySelector('[data-admin-room-filter]').addEventListener('change', () => renderAdminRows(dashboard, dashboard.adminOverview));
  dashboard.querySelector('[data-admin-export-users]').addEventListener('click', () => {
    const accounts = getFilteredAdminAccounts(dashboard);
    downloadAdminCsv('meeting-accounts.csv', ['Name', 'Email', 'Role', 'Verification', 'Joined', 'Last sign-in', 'Active sessions', 'Rooms'], accounts.map((account) => [account.name, account.email, account.role, account.emailVerified ? 'Verified' : 'Pending', formatAdminDate(account.createdAt), formatAdminDate(account.lastLoginAt), account.activeSessions, account.roomCount]));
  });
  dashboard.querySelector('[data-admin-export-rooms]').addEventListener('click', () => {
    const rooms = getFilteredAdminRooms(dashboard);
    downloadAdminCsv('meeting-recent-rooms.csv', ['Room', 'Code', 'Owner', 'Created', 'Members', 'Active participants'], rooms.map((room) => [room.name, room.id, room.owner, formatAdminDate(room.createdAt), room.memberCount, room.activeParticipants]));
  });
  loadAdminOverview(dashboard);
}

function formatAdminDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

function appendAdminCell(row, value) {
  const cell = document.createElement('td');
  cell.textContent = String(value ?? '—');
  row.append(cell);
  return cell;
}

function getFilteredAdminAccounts(dashboard) {
  const query = dashboard.querySelector('[data-admin-account-search]').value.trim().toLocaleLowerCase();
  const filter = dashboard.querySelector('[data-admin-account-filter]').value;
  return (dashboard.adminOverview?.users || []).filter((account) => {
    const matchesQuery = !query || `${account.name || ''} ${account.email || ''}`.toLocaleLowerCase().includes(query);
    const matchesFilter = filter === 'admin' ? account.role === 'admin'
      : filter === 'active' ? account.activeSessions > 0
        : filter === 'pending' ? !account.emailVerified
          : true;
    return matchesQuery && matchesFilter;
  });
}

function getFilteredAdminRooms(dashboard) {
  const query = dashboard.querySelector('[data-admin-room-search]').value.trim().toLocaleLowerCase();
  const filter = dashboard.querySelector('[data-admin-room-filter]').value;
  return (dashboard.adminOverview?.rooms || []).filter((room) => {
    const matchesQuery = !query || `${room.name || ''} ${room.id || ''} ${room.owner || ''}`.toLocaleLowerCase().includes(query);
    const matchesFilter = filter === 'live' ? room.activeParticipants > 0
      : filter === 'quiet' ? !room.activeParticipants
        : true;
    return matchesQuery && matchesFilter;
  });
}

function downloadAdminCsv(filename, headers, rows) {
  const csvCell = (value) => {
    let text = String(value ?? '');
    if (/^[\t\r ]*[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  };
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function renderAdminRows(dashboard, data) {
  if (!data) return;
  dashboard.adminOverview = data;
  for (const [key, value] of Object.entries(data.metrics || {})) {
    const metric = dashboard.querySelector(`[data-admin-metric="${key}"]`);
    if (metric) metric.textContent = Number(value || 0).toLocaleString();
  }
  const userBody = dashboard.querySelector('[data-admin-users]');
  userBody.replaceChildren();
  const accounts = getFilteredAdminAccounts(dashboard);
  dashboard.querySelector('[data-admin-user-count]').textContent = `${accounts.length} of ${(data.users || []).length}`;
  if (!accounts.length) {
    const row = document.createElement('tr'); appendAdminCell(row, data.users?.length ? 'No accounts match these filters.' : 'No accounts yet.').colSpan = 8; userBody.append(row);
  } else {
    for (const account of accounts) {
      const row = document.createElement('tr');
      const accountCell = document.createElement('td');
      accountCell.innerHTML = '<strong></strong><small></small>';
      accountCell.querySelector('strong').textContent = account.name || 'Unnamed account';
      accountCell.querySelector('small').textContent = account.email || 'No email';
      row.append(accountCell);
      const roleCell = appendAdminCell(row, '');
      const roleBadge = document.createElement('span'); roleBadge.className = `admin-role ${account.role === 'admin' ? 'is-admin' : ''}`; roleBadge.textContent = account.role || 'member'; roleCell.append(roleBadge);
      const verificationCell = appendAdminCell(row, '');
      const verificationBadge = document.createElement('span');
      verificationBadge.className = `admin-account-status ${account.emailVerified ? 'is-verified' : 'is-pending'}`;
      verificationBadge.textContent = account.emailVerified ? 'Verified' : 'Pending';
      verificationCell.append(verificationBadge);
      appendAdminCell(row, formatAdminDate(account.createdAt));
      appendAdminCell(row, formatAdminDate(account.lastLoginAt));
      const sessionsCell = appendAdminCell(row, account.activeSessions ? `${account.activeSessions} active` : '—');
      if (account.activeSessions) sessionsCell.classList.add('admin-session-active');
      appendAdminCell(row, account.roomCount || 0);
      const accessCell = appendAdminCell(row, '');
      const accessButton = document.createElement('button');
      accessButton.className = 'admin-access-button';
      accessButton.type = 'button';
      accessButton.textContent = account.role === 'admin' ? 'Revoke' : 'Grant';
      accessButton.disabled = !account.emailVerified || account.email === state.user?.email;
      if (!account.emailVerified) accessButton.title = 'This account must verify its email before admin access can be granted.';
      else if (account.email === state.user?.email) accessButton.title = 'You cannot change your own admin access.';
      accessButton.addEventListener('click', () => changeAdminAccess(dashboard, account, accessButton));
      accessCell.append(accessButton);
      userBody.append(row);
    }
  }

  const roomBody = dashboard.querySelector('[data-admin-rooms]');
  roomBody.replaceChildren();
  const rooms = getFilteredAdminRooms(dashboard);
  if (!rooms.length) {
    const row = document.createElement('tr'); appendAdminCell(row, data.rooms?.length ? 'No rooms match these filters.' : 'No meeting rooms yet.').colSpan = 5; roomBody.append(row);
  } else {
    for (const room of rooms) {
      const row = document.createElement('tr');
      const roomCell = document.createElement('td');
      roomCell.innerHTML = '<strong></strong><small></small>';
      roomCell.querySelector('strong').textContent = room.name || 'Meeting room';
      roomCell.querySelector('small').textContent = `Code ${room.id}`;
      row.append(roomCell);
      appendAdminCell(row, room.owner || 'Unknown');
      appendAdminCell(row, formatAdminDate(room.createdAt));
      appendAdminCell(row, room.memberCount || 0);
      const statusCell = appendAdminCell(row, '');
      const badge = document.createElement('span');
      badge.className = `admin-room-status ${room.activeParticipants ? 'is-live' : ''}`;
      badge.textContent = room.activeParticipants ? `${room.activeParticipants} live` : 'Quiet';
      statusCell.append(badge);
      roomBody.append(row);
    }
  }
}

async function loadAdminOverview(dashboard) {
  const error = dashboard.querySelector('[data-admin-error]');
  const updated = dashboard.querySelector('[data-admin-updated]');
  const refresh = dashboard.querySelector('[data-admin-refresh]');
  error.hidden = true;
  refresh.disabled = true;
  refresh.textContent = 'Refreshing…';
  try {
    const data = await api('/api/admin/overview');
    renderAdminRows(dashboard, data);
    updated.textContent = `Updated ${new Date(data.generatedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
  } catch (requestError) {
    error.textContent = requestError.message;
    error.hidden = false;
    updated.textContent = 'Dashboard data unavailable';
  } finally {
    refresh.disabled = false;
    refresh.textContent = 'Refresh data ↻';
  }
}

async function changeAdminAccess(dashboard, account, button) {
  const grant = account.role !== 'admin';
  if (!grant && !window.confirm(`Revoke admin access for ${account.email} and end their active sessions?`)) return;
  setBusy(button, true);
  try {
    const result = await api('/api/admin/accounts/admin-access', {
      method: 'POST',
      body: JSON.stringify({ email: account.email, grant }),
    });
    toast(result.message);
    await loadAdminOverview(dashboard);
  } catch (error) {
    toast(error.message, 'error');
  } finally {
    setBusy(button, false);
  }
}

async function fetchWorkspaceRooms() {
  const { rooms } = await api('/api/rooms');
  return rooms;
}

function makeEmptyState(title, description, buttonLabel = 'Start a meeting', action = 'meeting') {
  const empty = document.createElement('div'); empty.className = 'secondary-empty';
  const heading = document.createElement('strong'); heading.textContent = title;
  const copy = document.createElement('p'); copy.textContent = description;
  const button = document.createElement('button'); button.className = 'button button-primary'; button.type = 'button'; button.dataset.openAction = action;
  button.style.cssText = 'height:32px;padding:0 10px;font-size:9px'; button.textContent = buttonLabel;
  empty.append(heading, copy, button);
  return empty;
}

function createRoomCard(room, compact = false) {
  const date = new Date(room.createdAt);
  const validDate = !Number.isNaN(date.getTime());
  if (compact) {
    const row = document.createElement('div'); row.className = 'secondary-list-item';
    const icon = document.createElement('span'); icon.className = 'secondary-list-icon'; icon.textContent = '#';
    const copy = document.createElement('div'); copy.className = 'secondary-list-copy';
    const name = document.createElement('strong'); name.textContent = room.name;
    const detail = document.createElement('small');
    detail.textContent = (validDate ? date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Meeting room') + ' · Code ' + room.id;
    const join = document.createElement('button'); join.type = 'button'; join.dataset.joinRoomId = room.id; join.textContent = 'Join';
    copy.append(name, detail); row.append(icon, copy, join); return row;
  }

  const article = document.createElement('article'); article.className = 'event-card room-event';
  const dateBox = document.createElement('div'); dateBox.className = 'event-date';
  const day = document.createElement('strong'); day.textContent = validDate ? String(date.getDate()).padStart(2, '0') : '—';
  const month = document.createElement('span'); month.textContent = validDate ? date.toLocaleString([], { month: 'short' }).toUpperCase() : 'ROOM';
  dateBox.append(day, month);
  const info = document.createElement('div'); info.className = 'event-info';
  const titleRow = document.createElement('div'); titleRow.className = 'event-title-row';
  const title = document.createElement('strong'); title.textContent = room.name; titleRow.append(title);
  if (room.participantCount > 0) {
    const live = document.createElement('span'); live.className = 'event-live';
    const dot = document.createElement('i'); live.append(dot, document.createTextNode(' LIVE NOW')); titleRow.append(live);
  }
  const owner = document.createElement('p'); owner.textContent = room.owner === state.user?.name ? 'Created by you' : 'Created by ' + room.owner;
  const meta = document.createElement('div'); meta.className = 'event-meta';
  const created = document.createElement('span'); created.textContent = validDate ? date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Meeting room';
  const people = document.createElement('span'); people.textContent = room.participantCount + ' ' + (room.participantCount === 1 ? 'person' : 'people') + ' active';
  const artifacts = document.createElement('span'); artifacts.textContent = `${room.artifactCount || 0} saved artifact${room.artifactCount === 1 ? '' : 's'}`;
  meta.append(created, people, artifacts); info.append(titleRow, owner, meta);
  const join = document.createElement('button'); join.className = 'event-join'; join.type = 'button'; join.dataset.joinRoomId = room.id;
  join.append(document.createTextNode('Join '));
  const arrow = document.createElement('span'); arrow.innerHTML = premiumIcon('arrow-up-right'); join.append(arrow);
  article.append(dateBox, info, join); return article;
}

function renderWorkspaceRooms(rooms) {
  const roomCount = $('#room-count');
  const activeCount = rooms.filter((room) => Number(room.participantCount) > 0).length;
  if (roomCount) { roomCount.textContent = String(activeCount); roomCount.hidden = activeCount === 0; }
  const list = $('#home-room-list');
  if (list) {
    list.replaceChildren();
    if (!rooms.length) list.append(makeEmptyState('Your first room is ready.', 'Start a call and invite your team to join.'));
    else rooms.slice(0, 4).forEach((room) => list.append(createRoomCard(room)));
  }

  const links = $('#workspace-room-links');
  if (!links) return;
  links.replaceChildren();
  if (!rooms.length) {
    const empty = document.createElement('small'); empty.className = 'nav-room-empty'; empty.textContent = 'Your rooms appear here'; links.append(empty); return;
  }
  rooms.slice(0, 5).forEach((room) => {
    const button = document.createElement('button'); button.className = 'room-link'; button.type = 'button'; button.dataset.joinRoomId = room.id;
    const hash = document.createElement('span'); hash.className = 'room-hash'; hash.textContent = '#';
    const name = document.createElement('span'); name.className = 'room-link-name'; name.textContent = `${room.name} · ${room.id.slice(-4)}`;
    button.title = `${room.name} · Room code ${room.id}`;
    button.append(hash, name);
    if (room.participantCount > 0) { const presence = document.createElement('i'); presence.className = 'room-presence'; button.append(presence); }
    links.append(button);
  });
}

function renderMeetingHistory(container, rooms, activeOnly = false) {
  container.replaceChildren();
  const visibleRooms = activeOnly ? rooms.filter((room) => Number(room.participantCount) > 0) : rooms;
  if (!visibleRooms.length) {
    container.append(activeOnly
      ? makeEmptyState('No live meetings right now.', 'Start a new room or join with a meeting code.', 'Start a meeting', 'meeting')
      : makeEmptyState('No meeting history yet.', 'Create a room and invite your team to start a conversation.'));
    return;
  }
  visibleRooms.forEach((room) => container.append(createRoomCard(room, true)));
}

async function refreshWorkspaceRooms() {
  if (!state.user) return [];
  try {
    const rooms = await fetchWorkspaceRooms();
    renderWorkspaceRooms(rooms);
    return rooms;
  } catch (error) {
    const list = $('#home-room-list');
    if (list) list.replaceChildren(makeEmptyState('Could not load meeting rooms.', error.message, 'Retry', 'retryRooms'));
    return [];
  }
}

async function loadRoomHistory(container, { activeOnly = false } = {}) {
  try { renderMeetingHistory(container, await fetchWorkspaceRooms(), activeOnly); }
  catch (error) { container.replaceChildren(makeEmptyState('Could not load meetings.', error.message, 'Retry', 'retryMeetings')); }
}

const FILE_DATABASE = 'meeting-files';
function openFileDatabase() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error('This browser does not support local file storage.'));
    const request = indexedDB.open(FILE_DATABASE, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains('sharedFiles')) request.result.createObjectStore('sharedFiles', { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open local file storage.'));
  });
}

async function rememberFile(file) {
  const record = {
    id: crypto.randomUUID(), ownerId: state.user?.id || '', roomId: state.room?.id || '',
    name: String(file.name || 'Shared file').slice(0, 180), size: Number(file.size) || 0,
    type: file.type || 'application/octet-stream', blob: file.blob, createdAt: new Date().toISOString(),
  };
  try {
    const database = await openFileDatabase();
    try {
      await new Promise((resolve, reject) => {
        const transaction = database.transaction('sharedFiles', 'readwrite');
        transaction.objectStore('sharedFiles').put(record);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error || new Error('Could not save this file locally.'));
        transaction.onabort = () => reject(transaction.error || new Error('Could not save this file locally.'));
      });
    } finally { database.close(); }
  } catch (error) {
    console.warn('File was shared but could not be added to the local library.', error);
    toast('File was shared, but this browser could not save it in your file library.', 'error');
  }
  return record;
}

async function loadSharedFileLibrary(container) {
  container.replaceChildren(makeEmptyState('Loading shared files...', 'Your locally saved meeting files will appear here.'));
  let database;
  try {
    database = await openFileDatabase();
    const files = await new Promise((resolve, reject) => {
      const request = database.transaction('sharedFiles', 'readonly').objectStore('sharedFiles').getAll();
      request.onsuccess = () => resolve(request.result.filter((file) => file.ownerId === state.user?.id).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)));
      request.onerror = () => reject(request.error || new Error('Could not read shared files.'));
    });
    database.close(); database = null;
    let serverArtifacts = [];
    try { serverArtifacts = (await api('/api/artifacts')).artifacts || []; } catch { /* local files remain available if the server library is unavailable */ }
    container.replaceChildren();
    if (!files.length && !serverArtifacts.length) { container.append(makeEmptyState('No files shared yet.', 'Share a file while you are in a meeting.')); return; }
    for (const file of files) {
      const row = document.createElement('div'); row.className = 'secondary-list-item';
      const icon = document.createElement('span'); icon.className = 'secondary-list-icon'; icon.textContent = '↧';
      const copy = document.createElement('div'); copy.className = 'secondary-list-copy';
      const name = document.createElement('strong'); name.textContent = file.name;
      const date = new Date(file.createdAt);
      const detail = document.createElement('small'); detail.textContent = formatBytes(file.size) + ' · ' + date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
      const download = document.createElement('a'); download.className = 'link-button'; download.href = URL.createObjectURL(file.blob); download.download = file.name; download.textContent = 'Download ↗';
      copy.append(name, detail); row.append(icon, copy, download); container.append(row);
    }
    for (const file of serverArtifacts) {
      const row = document.createElement('div'); row.className = 'secondary-list-item';
      const icon = document.createElement('span'); icon.className = 'secondary-list-icon'; icon.textContent = file.kind === 'recording' ? '●' : '≡';
      const copy = document.createElement('div'); copy.className = 'secondary-list-copy';
      const name = document.createElement('strong'); name.textContent = file.name;
      const detail = document.createElement('small'); detail.textContent = `${file.kind} · ${formatBytes(file.size)} · ${file.roomName}`;
      const download = document.createElement('a'); download.className = 'link-button'; download.href = file.downloadUrl; download.download = file.name; download.textContent = 'Download ↗';
      copy.append(name, detail); row.append(icon, copy, download); container.append(row);
    }
  } catch (error) {
    if (database) database.close();
    container.replaceChildren(makeEmptyState('File library unavailable.', error.message, 'Start a meeting'));
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function escapeAttr(value) { return escapeHtml(value); }

function openModal(id) {
  const backdrop = $('#modal-backdrop');
  if (backdrop.hidden) state.modalTrigger = document.activeElement;
  $$('.modal-card').forEach((modal) => { modal.hidden = true; });
  $('#modal-backdrop').hidden = false;
  const modal = $(`#${id}`);
  modal.hidden = false;
  const focusTarget = $('input:not([readonly])', modal) || $('button:not([disabled])', modal);
  window.setTimeout(() => focusTarget?.focus(), 30);
}

function closeModal() {
  $('#modal-backdrop').hidden = true;
  $$('.modal-card').forEach((modal) => { modal.hidden = true; });
  const trigger = state.modalTrigger;
  state.modalTrigger = null;
  if (trigger instanceof HTMLElement && trigger.isConnected && !trigger.closest('[hidden]')) trigger.focus();
}

async function createAndJoinRoom(name = 'Quick team sync', startImmediately = false) {
  try {
    const { room } = await api('/api/rooms', { method: 'POST', body: JSON.stringify({ name }) });
    if (startImmediately) await joinRoom(room.id);
    else {
      state.pendingRoom = room;
      openInvite(room, true);
      refreshWorkspaceRooms();
    }
    return room;
  } catch (error) { toast(error.message, 'error'); }
}

function ensureJoinLobby() {
  let lobby = $('#join-lobby-modal');
  if (lobby) return lobby;
  lobby = document.createElement('section');
  lobby.id = 'join-lobby-modal';
  lobby.className = 'join-lobby-modal';
  lobby.hidden = true;
  lobby.setAttribute('role', 'dialog');
  lobby.setAttribute('aria-modal', 'true');
  lobby.setAttribute('aria-labelledby', 'join-lobby-title');
  lobby.innerHTML = `
    <div class="join-lobby-card">
      <div class="join-lobby-heading">
        <div><span class="eyebrow">BEFORE YOU JOIN</span><h2 id="join-lobby-title">Prepare for ${escapeHtml('Meeting')}</h2><p id="join-lobby-room"></p></div>
        <button class="modal-close" id="join-lobby-close" type="button" aria-label="Cancel joining">×</button>
      </div>
      <div class="join-lobby-grid">
        <div class="join-lobby-preview-wrap">
          <video id="join-lobby-preview" autoplay playsinline muted></video>
          <div id="join-lobby-placeholder" class="join-lobby-placeholder"><span id="join-lobby-initials"></span><strong>Camera preview</strong><small>Turn on your camera when ready</small></div>
          <span id="join-lobby-camera-state" class="join-lobby-state">Camera unavailable</span>
        </div>
        <div class="join-lobby-options">
          <div class="join-lobby-status" id="join-lobby-status" role="status" aria-live="polite">Checking your devices…</div>
          <label class="lobby-field"><span>Camera</span><select id="join-lobby-camera" aria-label="Select camera"><option value="">Default camera</option></select></label>
          <label class="lobby-field"><span>Microphone</span><select id="join-lobby-microphone" aria-label="Select microphone"><option value="">Default microphone</option></select></label>
          <div class="lobby-mic-test"><div class="lobby-mic-test-heading"><span>Microphone test</span><output id="join-lobby-mic-label">Waiting for permission</output></div><div class="lobby-meter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
          <button class="button button-quiet lobby-enable" id="join-lobby-enable" type="button">Enable camera and microphone</button>
          <p class="join-lobby-help" id="join-lobby-help">Your browser will ask for permission. You can still join with devices turned off.</p>
        </div>
      </div>
      <div class="join-lobby-actions"><button class="button button-quiet" id="join-lobby-cancel" type="button">Cancel</button><button class="button button-primary" id="join-lobby-join" type="button">Join meeting <span aria-hidden="true">→</span></button></div>
    </div>`;
  document.body.append(lobby);
  $('#join-lobby-initials', lobby).textContent = state.user?.initials || '?';
  $('#join-lobby-close', lobby).addEventListener('click', () => finishJoinLobby(null));
  $('#join-lobby-cancel', lobby).addEventListener('click', () => finishJoinLobby(null));
  $('#join-lobby-enable', lobby).addEventListener('click', () => prepareLobbyMedia());
  $('#join-lobby-camera', lobby).addEventListener('change', () => prepareLobbyMedia());
  $('#join-lobby-microphone', lobby).addEventListener('change', () => prepareLobbyMedia());
  $('#join-lobby-join', lobby).addEventListener('click', () => finishJoinLobby({ stream: state.lobbyStream }));
  return lobby;
}

let joinLobbyResolver = null;

function stopLobbyMedia() {
  state.lobbyRequestId += 1;
  state.lobbyStream?.getTracks().forEach((track) => track.stop());
  state.lobbyStream = null;
  if (state.lobbyMeterFrame) cancelAnimationFrame(state.lobbyMeterFrame);
  state.lobbyMeterFrame = 0;
  state.lobbyAudioContext?.close().catch(() => {});
  state.lobbyAudioContext = null;
  $$('.lobby-meter i').forEach((bar) => { bar.style.height = ''; });
}

function finishJoinLobby(result) {
  if (!joinLobbyResolver) return;
  const resolve = joinLobbyResolver;
  joinLobbyResolver = null;
  const lobby = $('#join-lobby-modal');
  if (lobby) lobby.hidden = true;
  if (result?.stream) {
    if (state.lobbyMeterFrame) cancelAnimationFrame(state.lobbyMeterFrame);
    state.lobbyMeterFrame = 0;
    state.lobbyAudioContext?.close().catch(() => {});
    state.lobbyAudioContext = null;
    state.lobbyStream = null;
  } else stopLobbyMedia();
  resolve(result);
}

function renderLobbyDevices(devices) {
  const camera = $('#join-lobby-camera');
  const microphone = $('#join-lobby-microphone');
  if (!camera || !microphone) return;
  const selectedCamera = camera.value;
  const selectedMicrophone = microphone.value;
  camera.replaceChildren(new Option('Default camera', ''));
  microphone.replaceChildren(new Option('Default microphone', ''));
  devices.filter((device) => device.kind === 'videoinput').forEach((device, index) => camera.add(new Option(device.label || `Camera ${index + 1}`, device.deviceId)));
  devices.filter((device) => device.kind === 'audioinput').forEach((device, index) => microphone.add(new Option(device.label || `Microphone ${index + 1}`, device.deviceId)));
  if ([...camera.options].some((option) => option.value === selectedCamera)) camera.value = selectedCamera;
  if ([...microphone.options].some((option) => option.value === selectedMicrophone)) microphone.value = selectedMicrophone;
}

function startLobbyMeter(stream) {
  if (!stream.getAudioTracks().length || !window.AudioContext) return;
  state.lobbyAudioContext?.close().catch(() => {});
  const context = new AudioContext();
  const analyser = context.createAnalyser();
  analyser.fftSize = 64;
  const source = context.createMediaStreamSource(stream);
  source.connect(analyser);
  const values = new Uint8Array(analyser.frequencyBinCount);
  const bars = $$('.lobby-meter i');
  const draw = () => {
    analyser.getByteFrequencyData(values);
    const level = Math.min(1, values.reduce((sum, value) => sum + value, 0) / values.length / 120);
    bars.forEach((bar, index) => { bar.style.height = `${Math.max(4, 5 + level * (index + 3) * 2)}px`; });
    state.lobbyMeterFrame = requestAnimationFrame(draw);
  };
  state.lobbyAudioContext = context;
  draw();
}

async function prepareLobbyMedia() {
  const lobby = $('#join-lobby-modal');
  if (!lobby || lobby.hidden) return;
  const status = $('#join-lobby-status');
  const enable = $('#join-lobby-enable');
  const join = $('#join-lobby-join');
  if (!navigator.mediaDevices?.getUserMedia) {
    status.textContent = 'This browser cannot access camera or microphone devices. You can still join.';
    setBusy(join, false);
    return;
  }
  const cameraId = $('#join-lobby-camera')?.value;
  const microphoneId = $('#join-lobby-microphone')?.value;
  stopLobbyMedia();
  const requestId = state.lobbyRequestId;
  state.lobbyPreparing = true;
  setBusy(enable, true);
  setBusy(join, false);
  status.textContent = 'Requesting device access…';
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: microphoneId ? { deviceId: { exact: microphoneId } } : true,
      video: cameraId ? { deviceId: { exact: cameraId }, width: { ideal: 1280 }, height: { ideal: 720 } } : { width: { ideal: 1280 }, height: { ideal: 720 } },
    });
    if (requestId !== state.lobbyRequestId || lobby.hidden) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }
    state.lobbyStream = stream;
    const devices = await navigator.mediaDevices.enumerateDevices();
    if (requestId !== state.lobbyRequestId || lobby.hidden) return;
    renderLobbyDevices(devices);
    $('#join-lobby-preview').srcObject = state.lobbyStream;
    $('#join-lobby-preview').hidden = false;
    $('#join-lobby-placeholder').hidden = true;
    $('#join-lobby-camera-state').textContent = 'Camera ready';
    $('#join-lobby-mic-label').textContent = 'Microphone ready';
    status.textContent = 'Your devices are ready.';
    startLobbyMeter(state.lobbyStream);
  } catch (error) {
    if (requestId !== state.lobbyRequestId || lobby.hidden) return;
    state.lobbyStream?.getTracks().forEach((track) => track.stop());
    state.lobbyStream = null;
    $('#join-lobby-preview').hidden = true;
    $('#join-lobby-placeholder').hidden = false;
    $('#join-lobby-camera-state').textContent = error.name === 'NotAllowedError' ? 'Permission needed' : 'Camera unavailable';
    $('#join-lobby-mic-label').textContent = error.name === 'NotAllowedError' ? 'Permission denied' : 'Microphone unavailable';
    status.textContent = error.name === 'NotAllowedError' ? 'Camera or microphone permission was denied. You can join with devices off.' : `Could not access your devices: ${error.message}`;
  } finally {
    if (requestId === state.lobbyRequestId) {
      state.lobbyPreparing = false;
      setBusy(enable, false);
      setBusy(join, false);
    }
  }
}

async function openJoinLobby(room) {
  const lobby = ensureJoinLobby();
  $('#join-lobby-title', lobby).textContent = `Prepare for ${room.name}`;
  $('#join-lobby-room', lobby).textContent = `Room ${room.id} · Check your camera and microphone before joining.`;
  $('#join-lobby-initials', lobby).textContent = state.user?.initials || '?';
  $('#join-lobby-preview', lobby).srcObject = null;
  $('#join-lobby-preview', lobby).hidden = true;
  $('#join-lobby-placeholder', lobby).hidden = false;
  $('#join-lobby-status', lobby).textContent = 'Checking your devices…';
  $('#join-lobby-camera-state', lobby).textContent = 'Camera unavailable';
  $('#join-lobby-mic-label', lobby).textContent = 'Waiting for permission';
  state.lobbyPreparing = false;
  setBusy($('#join-lobby-join', lobby), false);
  lobby.hidden = false;
  navigator.mediaDevices?.enumerateDevices?.().then(renderLobbyDevices).catch(() => {});
  prepareLobbyMedia();
  requestAnimationFrame(() => $('#join-lobby-join', lobby)?.focus());
  return new Promise((resolve) => { joinLobbyResolver = resolve; });
}

async function refreshLobbyDevices() {
  const lobby = $('#join-lobby-modal');
  if (!lobby || lobby.hidden || !navigator.mediaDevices?.enumerateDevices) return;
  try {
    const beforeCamera = $('#join-lobby-camera')?.value;
    const beforeMicrophone = $('#join-lobby-microphone')?.value;
    renderLobbyDevices(await navigator.mediaDevices.enumerateDevices());
    if (beforeCamera !== $('#join-lobby-camera')?.value || beforeMicrophone !== $('#join-lobby-microphone')?.value) {
      $('#join-lobby-status').textContent = 'Your available devices changed. Check the selected camera and microphone.';
    }
  } catch {}
}

function ensureWaitingOverlay() {
  let overlay = $('#waiting-room-overlay');
  if (overlay) return overlay;
  overlay = document.createElement('section');
  overlay.id = 'waiting-room-overlay';
  overlay.className = 'waiting-room-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = '<div class="waiting-room-card"><span class="waiting-room-icon" aria-hidden="true">◌</span><span class="eyebrow">WAITING ROOM</span><h2>You’re in the waiting room</h2><p id="waiting-room-message">The host has been notified. We’ll let you in when they’re ready.</p><div class="waiting-room-loader" aria-hidden="true"><i></i><i></i><i></i></div><button class="button button-quiet" id="waiting-room-leave" type="button">Leave waiting room</button></div>';
  document.body.append(overlay);
  $('#waiting-room-leave', overlay).addEventListener('click', () => finishAdmission({ status: 'cancelled' }));
  return overlay;
}

function finishAdmission(result) {
  if (!state.admissionResolver) return;
  const resolve = state.admissionResolver;
  state.admissionResolver = null;
  clearInterval(state.waitingPoll);
  state.waitingPoll = null;
  $('#waiting-room-overlay')?.remove();
  resolve(result);
}

async function waitForAdmission(room) {
  const overlay = ensureWaitingOverlay();
  $('#waiting-room-message', overlay).textContent = 'The host has been notified. We’ll let you in when they’re ready.';
  overlay.hidden = false;
  connectRoomSocket();
  const check = async () => {
    try {
      const result = await api(`/api/rooms/${room.id}/waiting?peerId=${encodeURIComponent(state.peerId)}`);
      if (result.status === 'admitted') finishAdmission(result);
    } catch (error) {
      if (error.message.includes('not available') || error.message.includes('session')) finishAdmission({ status: 'rejected', reason: error.message });
    }
  };
  await check();
  state.waitingPoll = window.setInterval(check, 1600);
  return new Promise((resolve) => { state.admissionResolver = resolve; });
}

async function joinRoom(roomId) {
  if (state.room) teardownMeeting();
  try {
    const { room } = await api(`/api/rooms/${encodeURIComponent(roomId)}`);
    const iceConfig = await api('/api/ice-config');
    if (Array.isArray(iceConfig.iceServers) && iceConfig.iceServers.length) state.iceServers = iceConfig.iceServers;
    const lobbyResult = await openJoinLobby(room);
    if (!lobbyResult) return;
    state.room = room;
    state.peerId = crypto.randomUUID();
    $('#meeting-name').textContent = room.name;
    $('#connection-status').dataset.quality = 'unknown';
    $('#meeting-code').textContent = `ROOM · ${room.id}`;
    $('#local-label').textContent = `${state.user.name} (You)`;
    $('#local-initials').textContent = state.user.initials;
    renderPage('meeting');
    state.chatOpen = !window.matchMedia('(max-width: 700px)').matches;
    $('#meeting-aside').hidden = !state.chatOpen;
    selectTab('chat');
    let mediaError = null;
    state.localStream = lobbyResult.stream || null;
    if (state.localStream) {
      state.micOn = Boolean(state.localStream.getAudioTracks().length);
      state.cameraOn = Boolean(state.localStream.getVideoTracks().length);
      $('#local-video').srcObject = state.localStream;
      $('#local-video').style.display = 'block';
      $('#local-placeholder').style.display = 'none';
    } else {
      mediaError = new Error('Media is unavailable');
      state.micOn = false;
      state.cameraOn = false;
      $('#local-video').style.display = 'none';
      $('#local-placeholder').style.display = 'grid';
    }
    let joined = await api(`/api/rooms/${room.id}/join`, { method: 'POST', body: JSON.stringify({ peerId: state.peerId }) });
    if (joined.status === 'waiting') {
      state.waiting = true;
      const admission = await waitForAdmission(room);
      if (admission?.status !== 'admitted') throw new Error(admission?.reason || 'The host did not admit you.');
      joined = await api(`/api/rooms/${room.id}/join`, { method: 'POST', body: JSON.stringify({ peerId: state.peerId }) });
      state.waiting = false;
    }
    $('#local-label').textContent = `${joined.self.name} (You)`;
    state.startedAt = Date.now();
    updateMeetingUI();
    startMeetingTimers();
    connectRoomSocket();
    await Promise.all(joined.peers.map((peer) => addPeer(peer)));
    await syncPeers();
    refreshWorkspaceRooms();
    if (mediaError) toast('Camera and microphone are off. You can still join and use chat.', 'error');
    else toast(`You're in ${room.name}.`);
  } catch (error) {
    finishAdmission({ status: 'cancelled' });
    if (state.room) teardownMeeting();
    if (state.currentPage === 'meeting') renderPage('home');
    state.room = null;
    if (error.message !== 'The host did not admit you.') toast(error.message, 'error');
  }
}

function startMeetingTimers() {
  clearInterval(state.pollTimer);
  clearInterval(state.presenceTimer);
  clearInterval(state.clockTimer);
  clearInterval(state.statsTimer);
  state.pollTimer = window.setInterval(pollMeeting, 1100);
  state.presenceTimer = window.setInterval(() => {
    if (state.room) api(`/api/rooms/${state.room.id}/presence`, { method: 'POST', body: JSON.stringify({ peerId: state.peerId }) }).catch(() => {});
  }, 6000);
  state.clockTimer = window.setInterval(updateClock, 1000);
  state.statsTimer = window.setInterval(refreshNetworkQuality, 5000);
  updateClock();
  refreshNetworkQuality();
}

function updateClock() {
  if (!state.startedAt) return;
  const seconds = Math.floor((Date.now() - state.startedAt) / 1000);
  $('#meeting-clock').textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

async function pollMeeting() {
  if (!state.room) return;
  await Promise.all([syncPeers(), receiveSignals()]);
}

async function syncPeers() {
  if (!state.room) return;
  try {
    const { peers } = await api(`/api/rooms/${state.room.id}/peers?peerId=${encodeURIComponent(state.peerId)}`);
    const currentIds = new Set(peers.map((peer) => peer.id));
    for (const peer of peers) {
      if (peer.id === state.peerId) continue;
      if (!state.connections.has(peer.id)) await addPeer(peer);
    }
    for (const [peerId, connection] of state.connections) {
      if (!currentIds.has(peerId)) {
        connection.pc.close();
        state.connections.delete(peerId);
        state.remotePeers.delete(peerId);
        $(`[data-peer-id="${CSS.escape(peerId)}"]`)?.remove();
      }
    }
    updateMeetingUI();
  } catch (error) {
    if (error.message.includes('session')) { toast(error.message, 'error'); await signOut(false); }
  }
}

function clearPeerRecovery(peerId) {
  const timer = state.recoveryTimers.get(peerId);
  if (timer) clearTimeout(timer);
  state.recoveryTimers.delete(peerId);
  state.recoveryAttempts.delete(peerId);
}

function schedulePeerRecovery(peerId) {
  if (!state.room || state.recoveryTimers.has(peerId)) return;
  const attempt = (state.recoveryAttempts.get(peerId) || 0) + 1;
  if (attempt > 3) {
    toast('A teammate could not be reconnected. They may need to rejoin.', 'error');
    return;
  }
  state.recoveryAttempts.set(peerId, attempt);
  const delay = Math.min(8000, 1200 * (2 ** (attempt - 1)));
  const timer = window.setTimeout(async () => {
    state.recoveryTimers.delete(peerId);
    const entry = state.connections.get(peerId);
    if (!entry || ['connected', 'completed'].includes(entry.pc.connectionState)) return;
    const peer = state.remotePeers.get(peerId) || entry.peer;
    entry.pc.close();
    state.connections.delete(peerId);
    $(`[data-peer-id="${CSS.escape(peerId)}"]`)?.remove();
    updateMeetingUI();
    await addPeer(peer);
  }, delay);
  state.recoveryTimers.set(peerId, timer);
}

async function refreshNetworkQuality() {
  if (!state.room || state.statsRunning || !state.connections.size) return;
  state.statsRunning = true;
  try {
    const quality = [];
    for (const entry of state.connections.values()) {
      if (!entry.pc.getStats) continue;
      const reports = await entry.pc.getStats();
      let rtt = 0; let lost = 0; let received = 0;
      reports.forEach((report) => {
        if (report.type === 'candidate-pair' && (report.selected || report.nominated) && report.currentRoundTripTime) rtt = Math.max(rtt, report.currentRoundTripTime);
        if (report.type === 'inbound-rtp' && report.kind === 'video') { lost += report.packetsLost || 0; received += report.packetsReceived || 0; }
      });
      const loss = received + lost ? lost / (received + lost) : 0;
      quality.push(rtt > .5 || loss > .08 ? 'poor' : rtt > .25 || loss > .03 ? 'fair' : 'good');
    }
    const level = quality.includes('poor') ? 'poor' : quality.includes('fair') ? 'fair' : quality.length ? 'good' : 'unknown';
    const label = { good: 'Good connection', fair: 'Fair connection', poor: 'Poor connection', unknown: 'Checking connection' }[level];
    const status = $('#connection-status');
    if (status) {
      status.dataset.quality = level;
      const span = $('span', status);
      if (span && ![...state.connections.values()].some((entry) => entry.pc.connectionState === 'failed')) span.textContent = label;
    }
  } catch (error) { console.debug('Network stats unavailable', error); }
  finally { state.statsRunning = false; }
}

async function addPeer(peer) {
  if (!state.room || state.connections.has(peer.id)) return;
  const pc = new RTCPeerConnection({ iceServers: state.iceServers });
  const entry = { pc, peer, channel: null, stream: new MediaStream(), pendingCandidates: [] };
  state.connections.set(peer.id, entry);
  state.remotePeers.set(peer.id, peer);
  if (state.localStream) state.localStream.getTracks().forEach((track) => pc.addTrack(track, state.localStream));
  pc.onicecandidate = (event) => {
    if (event.candidate) sendSignal(peer.id, 'candidate', event.candidate.toJSON());
  };
  pc.ontrack = (event) => {
    const [stream] = event.streams;
    if (stream) entry.stream = stream;
    else if (!entry.stream.getTracks().some((track) => track.id === event.track.id)) entry.stream.addTrack(event.track);
    renderRemoteTile(peer, entry.stream);
  };
  pc.ondatachannel = (event) => attachDataChannel(entry, event.channel);
  pc.onconnectionstatechange = () => {
    updateMeetingUI();
    if (['connected', 'completed'].includes(pc.connectionState)) clearPeerRecovery(peer.id);
    else if (['disconnected', 'failed'].includes(pc.connectionState)) schedulePeerRecovery(peer.id);
  };
  pc.oniceconnectionstatechange = () => {
    if (pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed') clearPeerRecovery(peer.id);
    else if (['disconnected', 'failed'].includes(pc.iceConnectionState)) schedulePeerRecovery(peer.id);
    updateMeetingUI();
  };
  if (state.peerId.localeCompare(peer.id) < 0) {
    attachDataChannel(entry, pc.createDataChannel('meeting-room', { ordered: true }));
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      await sendSignal(peer.id, 'offer', pc.localDescription.toJSON());
    } catch (error) { console.error('Unable to create call offer', error); }
  }
}

function attachDataChannel(entry, channel) {
  entry.channel = channel;
  channel.onopen = () => {
    updateMeetingUI();
    if (state.boardStrokes.length) {
      try { channel.send(JSON.stringify({ kind: 'whiteboard:snapshot', strokes: state.boardStrokes })); } catch {}
    }
  };
  channel.onmessage = (event) => handleRoomMessage(entry.peer, event.data);
  channel.onclose = updateMeetingUI;
}

function joinSocketRoom() {
  if (!state.socket?.connected || !state.room || !state.peerId) return;
  state.socketRoomReady = false;
  if (state.waiting) {
    state.socket.emit('room:waiting-join', { roomId: state.room.id, peerId: state.peerId });
    return;
  }
  state.socket.emit('room:join', { roomId: state.room.id, peerId: state.peerId }, (result) => {
    if (!result?.ok) { console.warn('Socket.IO signaling could not join this room', result?.error); return; }
    state.socketRoomReady = true;
    syncParticipantState({ handRaised: state.handRaised, micOn: state.micOn, cameraOn: state.cameraOn, screenSharing: state.screenSharing });
    receiveSignals(true);
  });
}

function connectRoomSocket() {
  if (typeof window.io !== 'function' || !state.room) return;
  if (!state.socket) {
    state.socket = window.io({ autoConnect: false, auth: { csrfToken: state.csrfToken } });
    state.socket.on('connect', joinSocketRoom);
    state.socket.on('room:peer-joined', (peer) => {
      if (peer.id !== state.peerId && !state.connections.has(peer.id)) addPeer(peer);
    });
    state.socket.on('room:waiting-request', () => {
      refreshWaitingParticipants();
      toast('Someone is waiting to join.');
    });
    state.socket.on('room:participant-state', (participant) => {
      const peer = state.remotePeers.get(participant.id);
      if (!peer) return;
      Object.assign(peer, participant);
      const tile = $(`[data-peer-id="${CSS.escape(participant.id)}"]`);
      const mic = $('.mic-status', tile);
      if (mic) mic.innerHTML = premiumIcon(participant.micOn === false ? 'mic-off' : 'mic');
      tile?.classList.toggle('screen-share-tile', participant.screenSharing === true);
      updateMeetingUI();
    });
    state.socket.on('room:reaction', ({ reaction, id }) => {
      showReaction(reaction, state.remotePeers.get(id)?.name || 'A teammate');
    });
    state.socket.on('room:peer-left', ({ id }) => removePeer(id));
    state.socket.on('room:signal', (signal) => processSignal(signal));
    state.socket.on('room:admission', (result) => {
      if (result?.status === 'admitted') {
        state.waiting = false;
        finishAdmission({ status: 'admitted', room: result.room });
      } else if (result?.status === 'ended') {
        teardownMeeting(); state.currentPage = 'home'; renderPage('home'); toast('The host ended the meeting.');
      } else if (result?.status === 'rejected' || result?.status === 'removed') {
        finishAdmission(result);
      }
    });
    state.socket.on('connect_error', (error) => console.info('Socket.IO unavailable; using HTTP signaling.', error.message));
    state.socket.on('disconnect', () => { state.socketRoomReady = false; if (state.room && navigator.onLine) window.setTimeout(() => connectRoomSocket(), 1200); });
  }
  state.socket.auth = { csrfToken: state.csrfToken };
  if (state.socket.connected) joinSocketRoom(); else state.socket.connect();
}

async function sendSignal(to, type, payload) {
  if (!state.room) return;
  if (state.socket?.connected) {
    const result = await new Promise((resolve) => {
      let settled = false;
      const finish = (value) => { if (!settled) { settled = true; clearTimeout(timeout); resolve(value); } };
      const timeout = window.setTimeout(() => finish(null), 2500);
      state.socket.emit('room:signal', { roomId: state.room.id, from: state.peerId, to, type, payload }, finish);
    });
    if (result?.delivered) return;
  }
  try {
    await api(`/api/rooms/${state.room.id}/signals`, { method: 'POST', body: JSON.stringify({ from: state.peerId, to, type, payload }) });
  } catch (error) { console.warn('Call signal was not delivered', error); }
}

async function receiveSignals(force = false) {
  if (state.socket?.connected && !force) return;
  try {
    const { signals } = await api(`/api/rooms/${state.room.id}/signals?peerId=${encodeURIComponent(state.peerId)}`);
    for (const signal of signals) await processSignal(signal);
  } catch (error) {
    if (error.message.includes('session')) { toast(error.message, 'error'); await signOut(false); }
  }
}

async function processSignal(signal) {
  if (!state.room) return;
  if (!state.connections.has(signal.from)) {
    const { peers } = await api(`/api/rooms/${state.room.id}/peers?peerId=${encodeURIComponent(state.peerId)}`);
    const peer = peers.find((item) => item.id === signal.from);
    if (peer) await addPeer(peer);
  }
  const entry = state.connections.get(signal.from);
  if (!entry) return;
  try {
    if (signal.type === 'offer') {
      await entry.pc.setRemoteDescription(new RTCSessionDescription(signal.payload));
      while (entry.pendingCandidates.length) await entry.pc.addIceCandidate(new RTCIceCandidate(entry.pendingCandidates.shift()));
      const answer = await entry.pc.createAnswer();
      await entry.pc.setLocalDescription(answer);
      await sendSignal(signal.from, 'answer', entry.pc.localDescription.toJSON());
    } else if (signal.type === 'answer') {
      await entry.pc.setRemoteDescription(new RTCSessionDescription(signal.payload));
      while (entry.pendingCandidates.length) await entry.pc.addIceCandidate(new RTCIceCandidate(entry.pendingCandidates.shift()));
    } else if (signal.type === 'candidate') {
      if (entry.pc.remoteDescription) await entry.pc.addIceCandidate(new RTCIceCandidate(signal.payload));
      else entry.pendingCandidates.push(signal.payload);
    }
  } catch (error) { console.warn('Call signal could not be applied', error); }
}

function renderRemoteTile(peer, stream) {
  let tile = $(`[data-peer-id="${CSS.escape(peer.id)}"]`);
  if (!tile) {
    tile = document.createElement('div');
    tile.className = `video-tile remote-tile${peer.screenSharing ? ' screen-share-tile' : ''}`;
    tile.dataset.peerId = peer.id;
    const video = document.createElement('video');
    video.autoplay = true; video.playsInline = true; video.srcObject = stream;
    const placeholder = document.createElement('div'); placeholder.className = 'tile-placeholder';
    placeholder.innerHTML = `<span class="premium-avatar-placeholder" aria-hidden="true">${premiumIcon('person')}</span>`;
    const label = document.createElement('div'); label.className = 'tile-label';
    label.innerHTML = `<span class="mic-status">${premiumIcon(peer.micOn === false ? 'mic-off' : 'mic')}</span><span>${escapeHtml(peer.name)}</span><span class="tile-speaking-dot"></span>`;
    tile.append(video, placeholder, label);
    $('#stage-grid').append(tile);
  } else {
    const video = $('video', tile); if (video.srcObject !== stream) video.srcObject = stream;
  }
  $('video', tile).style.display = 'block';
  $('.tile-placeholder', tile).style.display = 'none';
  const videoTrack = stream.getVideoTracks()[0];
  if (videoTrack) {
    videoTrack.onmute = () => { $('video', tile).style.display = 'none'; $('.tile-placeholder', tile).style.display = 'grid'; };
    videoTrack.onunmute = () => { $('video', tile).style.display = 'block'; $('.tile-placeholder', tile).style.display = 'none'; };
  }
  updateMeetingUI();
}

function removePeer(peerId) {
  clearPeerRecovery(peerId);
  const connection = state.connections.get(peerId);
  connection?.pc.close();
  state.connections.delete(peerId);
  state.remotePeers.delete(peerId);
  $(`[data-peer-id="${CSS.escape(peerId)}"]`)?.remove();
  updateMeetingUI();
}

function updateMeetingUI() {
  if (!state.room) return;
  const count = 1 + state.connections.size;
  $('#participant-count').textContent = `${count} ${count === 1 ? 'person' : 'people'}`;
  $('#people-tab-count').textContent = count;
  $('#people-heading-count').textContent = count;
  $('#stage-empty').hidden = count > 1;
  updatePresentationLayout();
  const connectionStates = [...state.connections.values()].map((entry) => entry.pc.connectionState);
  const quality = $('#connection-status')?.dataset.quality;
  const qualityLabel = quality && quality !== 'unknown' ? ` · ${quality[0].toUpperCase()}${quality.slice(1)} connection` : '';
  const connectionText = !connectionStates.length ? 'Waiting for teammates'
    : connectionStates.includes('failed') ? 'Connection issue'
      : connectionStates.every((status) => status === 'connected') ? `Connected securely${qualityLabel}`
        : 'Connecting to teammates';
  $('#connection-status span').textContent = connectionText;
  $('#connection-status').classList.toggle('connection-warning', connectionText === 'Connection issue');
  renderPeople();
  $('#toggle-mic').classList.toggle('off', !state.micOn);
  $('#toggle-mic').classList.toggle('active', state.micOn);
  $('#toggle-mic').setAttribute('aria-pressed', String(state.micOn));
  $('#toggle-mic').setAttribute('aria-label', state.micOn ? 'Mute microphone' : 'Unmute microphone');
  $('#toggle-mic small').textContent = state.micOn ? 'Mute' : 'Unmute';
  $('#local-mic-status').innerHTML = premiumIcon(state.micOn ? 'mic' : 'mic-off');
  $('#toggle-camera').classList.toggle('off', !state.cameraOn);
  $('#toggle-camera').classList.toggle('active', state.cameraOn);
  $('#toggle-camera').setAttribute('aria-pressed', String(state.cameraOn));
  $('#toggle-camera').setAttribute('aria-label', state.cameraOn ? 'Turn camera off' : 'Turn camera on');
  $('#toggle-camera small').textContent = state.cameraOn ? 'Stop video' : 'Start video';
  $('#share-screen').classList.toggle('active', state.screenSharing);
  $('#share-screen').setAttribute('aria-pressed', String(state.screenSharing));
  $('#share-screen').setAttribute('aria-label', state.screenSharing ? 'Stop screen sharing' : 'Share screen');
  $('#share-screen small').textContent = state.screenSharing ? 'Stop sharing' : 'Share screen';
  const endMeetingButton = $('#end-meeting-for-all');
  if (endMeetingButton) endMeetingButton.hidden = state.user?.id !== state.room.ownerId;
  $('#toggle-chat').classList.toggle('active', state.chatOpen && state.activeTab === 'chat');
  $('#toggle-chat').setAttribute('aria-pressed', String(state.chatOpen && state.activeTab === 'chat'));
  $('#toggle-chat').setAttribute('aria-label', state.chatOpen ? 'Hide meeting panel' : 'Open chat panel');
  $('#toggle-participants').classList.toggle('active', state.chatOpen && state.activeTab === 'people');
  $('#toggle-participants').setAttribute('aria-pressed', String(state.chatOpen && state.activeTab === 'people'));
  const handButton = $('#toggle-hand');
  if (handButton) {
    handButton.classList.toggle('active', state.handRaised);
    handButton.setAttribute('aria-pressed', String(state.handRaised));
    handButton.setAttribute('aria-label', state.handRaised ? 'Lower hand' : 'Raise hand');
    $('small', handButton).textContent = state.handRaised ? 'Lower hand' : 'Raise hand';
  }
}

function updatePresentationLayout() {
  const stage = $('#stage-area');
  const grid = $('#stage-grid');
  const localTile = $('#local-tile');
  if (!stage || !grid || !localTile) return;
  localTile.classList.toggle('screen-share-tile', state.screenSharing);
  const hasScreenShare = state.screenSharing || $$('.screen-share-tile', grid).some((tile) => tile !== localTile);
  stage.classList.toggle('has-screen-share', hasScreenShare);
  grid.classList.toggle('presentation-mode', hasScreenShare);
}

function renderPeople() {
  const list = $('#people-list');
  if (!list) return;
  const everyone = [{ id: state.peerId, name: state.user.name, initials: state.user.initials, handRaised: state.handRaised, micOn: state.micOn, screenSharing: state.screenSharing, self: true }, ...state.remotePeers.values()];
  list.innerHTML = '<div class="people-section-label">IN THE ROOM · ' + everyone.length + '</div>';
  for (const person of everyone) {
    const row = document.createElement('div'); row.className = 'person-row';
    const avatar = document.createElement('span'); avatar.className = 'avatar'; avatar.textContent = person.initials || person.name.slice(0, 1).toUpperCase();
    const copy = document.createElement('span'); copy.className = 'person-copy';
    const hand = person.handRaised ? ' · Hand raised' : '';
    const media = person.self ? (state.micOn ? 'Mic on' : 'Mic off') : (person.micOn === false ? 'Mic off' : 'Mic on');
    copy.innerHTML = `<strong>${escapeHtml(person.name)}${person.self ? ' (You)' : ''}</strong><small>${person.self ? 'Meeting host' : media + hand}</small>`;
    const presence = document.createElement('i'); presence.className = 'person-presence';
    row.append(avatar, copy, presence);
    if (!person.self && state.user?.id === state.room.ownerId) {
      const mute = document.createElement('button'); mute.className = 'person-action-button'; mute.type = 'button'; mute.textContent = 'Mute'; mute.addEventListener('click', () => muteParticipant(person.id));
      const remove = document.createElement('button'); remove.className = 'person-action-button person-action-danger'; remove.type = 'button'; remove.textContent = 'Remove'; remove.addEventListener('click', () => moderateRoom('remove', person.id));
      row.append(mute, remove);
    }
    list.append(row);
  }
  if (state.user?.id === state.room.ownerId) {
    const controls = document.createElement('div');
    controls.className = 'people-host-controls';
    const waitingButton = document.createElement('button');
    waitingButton.className = 'people-setting-button';
    waitingButton.type = 'button';
    waitingButton.textContent = state.room.waitingRoom ? 'Disable waiting room' : 'Enable waiting room';
    waitingButton.addEventListener('click', () => updateRoomSettings({ waitingRoom: !state.room.waitingRoom }));
    const lockButton = document.createElement('button');
    lockButton.className = 'people-setting-button';
    lockButton.type = 'button';
    lockButton.textContent = state.room.locked ? 'Unlock meeting' : 'Lock meeting';
    lockButton.addEventListener('click', () => updateRoomSettings({ locked: !state.room.locked }));
    controls.append(waitingButton, lockButton);
    const muteAllButton = document.createElement('button');
    muteAllButton.className = 'people-setting-button'; muteAllButton.type = 'button'; muteAllButton.textContent = 'Mute all';
    muteAllButton.addEventListener('click', muteAllParticipants);
    controls.append(muteAllButton);
    list.append(controls);
    const raisedHands = everyone.filter((person) => !person.self && person.handRaised);
    if (raisedHands.length) {
      const raisedHeading = document.createElement('div');
      raisedHeading.className = 'people-section-label raised-hands-heading';
      raisedHeading.textContent = `RAISED HANDS · ${raisedHands.length}`;
      list.append(raisedHeading);
      raisedHands.forEach((person) => {
        const raisedRow = document.createElement('div');
        raisedRow.className = 'person-row raised-hand-row';
        raisedRow.innerHTML = `<span class="raised-hand-mark" aria-hidden="true">${premiumIcon('hand')}</span><span class="person-copy"><strong>${escapeHtml(person.name)}</strong><small>Wants to speak</small></span>`;
        list.append(raisedRow);
      });
    }
    if (state.waitingParticipants.length) {
      const waitingHeading = document.createElement('div');
      waitingHeading.className = 'people-section-label waiting-heading';
      waitingHeading.textContent = `WAITING · ${state.waitingParticipants.length}`;
      list.append(waitingHeading);
      state.waitingParticipants.forEach((person) => {
        const row = document.createElement('div');
        row.className = 'person-row waiting-person-row';
        row.innerHTML = `<span class="avatar">${escapeHtml(person.initials || '?')}</span><span class="person-copy"><strong>${escapeHtml(person.name)}</strong><small>Waiting for admission</small></span>`;
        const admit = document.createElement('button');
        admit.className = 'person-action-button'; admit.type = 'button'; admit.textContent = 'Admit';
        admit.addEventListener('click', () => moderateRoom('admit', person.id));
        const reject = document.createElement('button');
        reject.className = 'person-action-button person-action-danger'; reject.type = 'button'; reject.textContent = 'Reject';
        reject.addEventListener('click', () => moderateRoom('reject', person.id));
        row.append(admit, reject); list.append(row);
      });
      const admitAll = document.createElement('button');
      admitAll.className = 'people-admit-all'; admitAll.type = 'button'; admitAll.textContent = 'Admit all waiting participants';
      admitAll.addEventListener('click', () => moderateRoom('admit-all'));
      list.append(admitAll);
    }
    refreshWaitingParticipants();
  }
  if (everyone.length === 1) list.insertAdjacentHTML('beforeend', '<div class="secondary-empty"><strong>Room for one more.</strong><p>Invite someone and get the conversation going.</p></div>');
}

function syncParticipantState(changes = {}) {
  if (!state.room || !state.peerId || state.waiting) return;
  broadcast({ kind: 'participant-state', id: state.peerId, state: changes });
  if (state.socket?.connected) state.socket.emit('room:participant-state', { roomId: state.room.id, peerId: state.peerId, state: changes });
}

function showReaction(reaction, sender = 'You') {
  const symbols = { 'thumbs-up': '👍', applause: '👏', heart: '❤️', laugh: '😂' };
  const node = document.createElement('div');
  node.className = 'reaction-burst';
  node.setAttribute('role', 'status');
  node.textContent = `${REACTION_EMOJIS[reaction] || '✨'} ${sender}`;
  node.textContent = `${reaction.replace('-', ' ')} · ${sender}`;
  $('#toast-region').append(node);
  window.setTimeout(() => node.remove(), 2200);
}

async function sendReaction(reaction) {
  showReaction(reaction);
  if (!state.room || state.waiting) return;
  if (broadcast({ kind: 'reaction', reaction }) > 0) return;
  if (typeof window.io !== 'function') return toast('Reaction shown to you, but live room sync is unavailable.', 'error');
  connectRoomSocket();
  const started = Date.now();
  while (!state.socketRoomReady && Date.now() - started < 4000) {
    await new Promise((resolve) => window.setTimeout(resolve, 60));
  }
  if (!state.socketRoomReady) return toast('Could not connect your reaction to the room.', 'error');
  const deliver = () => state.socket?.emit('room:reaction', { roomId: state.room.id, reaction }, (result) => {
    if (!result?.ok) toast(result?.error || 'Reaction could not be sent.', 'error');
  });
  if (state.socket?.connected) return deliver();
  if (typeof window.io === 'function') {
    connectRoomSocket();
    state.socket?.once('connect', deliver);
    toast('Connecting to the room…');
  } else toast('Reaction shown to you, but live room sync is unavailable.', 'error');
}

function ensureInteractionControls() {
  const center = $('.controls-center');
  if (!center || $('#toggle-reactions')) return;
  const hand = document.createElement('button');
  hand.className = 'control-button control-standard'; hand.id = 'toggle-hand'; hand.type = 'button'; hand.setAttribute('aria-pressed', 'false');
  hand.innerHTML = `<span class="control-symbol" aria-hidden="true">${premiumIcon('hand')}</span><small>Raise hand</small>`;
  const reactions = document.createElement('div');
  reactions.className = 'reaction-control';
  reactions.innerHTML = `<button class="control-button control-standard" id="toggle-reactions" type="button" aria-expanded="false" aria-controls="reaction-menu"><span class="control-symbol" aria-hidden="true">${premiumIcon('thumbs-up')}</span><small>React</small></button><div class="reaction-menu" id="reaction-menu" hidden role="menu"><button type="button" data-reaction="thumbs-up" role="menuitem" aria-label="Thumbs up">👍</button><button type="button" data-reaction="applause" role="menuitem" aria-label="Applause">👏</button><button type="button" data-reaction="heart" role="menuitem" aria-label="Heart">❤️</button><button type="button" data-reaction="laugh" role="menuitem" aria-label="Laugh">😂</button></div>`;
  hand.className = 'reaction-hand-action';
  hand.setAttribute('role', 'menuitem');
  hand.innerHTML = `<span class="reaction-menu-icon"><span class="reaction-emoji">✋</span>${premiumIcon('hand')}</span><span><strong>Raise hand</strong><small>Ask to speak</small></span>`;
  center.insertBefore(reactions, center.firstChild);
  const menu = $('.reaction-menu', reactions);
  menu.prepend(hand);
  const reactionRow = document.createElement('div');
  reactionRow.className = 'reaction-options';
  const reactionDivider = document.createElement('div');
  reactionDivider.className = 'reaction-menu-divider';
  reactionDivider.setAttribute('role', 'separator');
  menu.append(reactionDivider, reactionRow);
  const zoomReactionLabels = { 'thumbs-up': 'Like', applause: 'Applause', heart: 'Heart', laugh: 'Laugh', surprised: 'Wow', sad: 'Sad', celebrate: 'Celebrate', pray: 'Thanks' };
  for (const [reaction, label] of [['surprised', 'Wow'], ['sad', 'Sad'], ['celebrate', 'Celebrate'], ['pray', 'Thanks']]) {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.reaction = reaction; button.setAttribute('role', 'menuitem'); button.setAttribute('aria-label', label); menu.appendChild(button);
  }
  const zoomReactionEmojis = REACTION_EMOJIS;
  const reactionIcons = { 'thumbs-up': 'thumbs-up', applause: 'applause', heart: 'heart', laugh: 'laugh' };
  const reactionEmojis = { 'thumbs-up': '👍', applause: '👏', heart: '❤️', laugh: '😂' };
  $$('#reaction-menu [data-reaction]').forEach((button) => {
    button.innerHTML = `<span class="reaction-emoji">${zoomReactionEmojis[button.dataset.reaction]}</span><span class="reaction-choice-label">${zoomReactionLabels[button.dataset.reaction]}</span>`;
    reactionRow.append(button);
  });
  hand.addEventListener('click', () => {
    state.handRaised = !state.handRaised;
    syncParticipantState({ handRaised: state.handRaised });
    updateMeetingUI();
    hand.setAttribute('aria-pressed', String(state.handRaised));
    $('strong', hand).textContent = state.handRaised ? 'Lower hand' : 'Raise hand';
    $('small', hand).textContent = state.handRaised ? 'Let others know' : 'Ask to speak';
  });
  $('#toggle-reactions').addEventListener('click', () => {
    const menu = $('#reaction-menu');
    menu.hidden = !menu.hidden;
    $('#toggle-reactions').setAttribute('aria-expanded', String(!menu.hidden));
  });
  menu.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-reaction]') : null;
    if (!button || !menu.contains(button)) return;
    event.preventDefault();
    event.stopPropagation();
    sendReaction(button.dataset.reaction);
    menu.hidden = true;
    $('#toggle-reactions').setAttribute('aria-expanded', 'false');
  });
}

function ensureMeetingTools() {
  const left = $('.controls-left');
  if (!left || $('#toggle-recording')) return;
  const recording = document.createElement('button');
  recording.className = 'control-button control-standard'; recording.id = 'toggle-recording'; recording.type = 'button'; recording.innerHTML = `<span class="control-symbol">${premiumIcon('circle')}</span><small>Record</small>`;
  const transcript = document.createElement('button');
  transcript.className = 'control-button control-standard'; transcript.id = 'toggle-transcript'; transcript.type = 'button'; transcript.innerHTML = `<span class="control-symbol">${premiumIcon('grid')}</span><small>Transcript</small>`;
  left.append(recording, transcript);
  recording.addEventListener('click', toggleRecording);
  transcript.addEventListener('click', toggleTranscript);
  const end = document.createElement('button'); end.className = 'control-button control-standard host-end-control'; end.id = 'end-meeting-for-all'; end.type = 'button'; end.innerHTML = `<span class="control-symbol">${premiumIcon('x')}</span><small>End meeting</small>`;
  end.addEventListener('click', endMeetingForAll); $('.controls-right')?.prepend(end);
}

async function endMeetingForAll() {
  if (!state.room || state.user?.id !== state.room.ownerId) return toast('Only the host can end the meeting.', 'error');
  if (!window.confirm('End this meeting for everyone?')) return;
  try { await api(`/api/rooms/${state.room.id}/end`, { method: 'POST', body: '{}' }); teardownMeeting(); state.currentPage = 'home'; renderPage('home'); toast('Meeting ended for everyone.'); }
  catch (error) { toast(error.message, 'error'); }
}

function toggleRecording() {
  if (state.recording) {
    state.recorder?.stop();
    return;
  }
  if (!state.room || state.user?.id !== state.room.ownerId) return toast('Only the meeting host can record.', 'error');
  if (!state.localStream || typeof MediaRecorder === 'undefined') return toast('Recording is not available in this browser.', 'error');
  const recordingStream = createRecordingStream();
  const mimeType = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find((type) => MediaRecorder.isTypeSupported(type));
  try { state.recorder = new MediaRecorder(recordingStream, mimeType ? { mimeType } : undefined); } catch (error) { return toast(`Recording could not start: ${error.message}`, 'error'); }
  state.recordingChunks = [];
  state.recorder.ondataavailable = (event) => { if (event.data.size) state.recordingChunks.push(event.data); };
  state.recorder.onstop = async () => {
    const blob = new Blob(state.recordingChunks, { type: state.recorder?.mimeType || 'video/webm' });
    cancelAnimationFrame(state.recordingFrame); state.recordingCanvas = null;
    const name = `meeting-${new Date().toISOString().replace(/[:.]/g, '-')}.webm`; await rememberFile({ name, size: blob.size, type: blob.type, blob }); await uploadArtifact('recording', blob, name);
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = name; link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000); state.recordingChunks = []; state.recorder = null; state.recording = false; updateRecordingUI(); toast('Recording downloaded.');
  };
  state.recorder.start(1000); state.recording = true; updateRecordingUI(); toast('Recording started.');
}

function createRecordingStream() {
  if (!HTMLCanvasElement.prototype.captureStream) return state.localStream;
  const canvas = document.createElement('canvas'); canvas.width = 1280; canvas.height = 720; state.recordingCanvas = canvas;
  const context = canvas.getContext('2d'); const videos = [$('#local-video'), ...$$('.remote-tile video')];
  const draw = () => { context.fillStyle = '#111827'; context.fillRect(0, 0, canvas.width, canvas.height); const columns = videos.length > 1 ? 2 : 1; const rows = Math.ceil(videos.length / columns); const width = canvas.width / columns; const height = canvas.height / rows; videos.forEach((video, index) => { if (video?.readyState >= 2) { const x = (index % columns) * width; const y = Math.floor(index / columns) * height; context.drawImage(video, x, y, width, height); } }); state.recordingFrame = requestAnimationFrame(draw); };
  draw();
  const stream = canvas.captureStream(30);
  const tracks = [state.localStream, ...[...state.connections.values()].map((entry) => entry.stream)].flatMap((item) => item?.getAudioTracks?.() || []);
  for (const track of tracks) if (!stream.getAudioTracks().some((existing) => existing.id === track.id)) stream.addTrack(track);
  return stream;
}

function updateRecordingUI() {
  const button = $('#toggle-recording');
  if (!button) return;
  button.classList.toggle('active', state.recording); button.setAttribute('aria-pressed', String(state.recording)); $('small', button).textContent = state.recording ? 'Stop recording' : 'Record';
}

function toggleTranscript() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (state.speechRecognition) { state.speechRecognition.stop(); state.speechRecognition = null; $('#toggle-transcript').classList.remove('active'); downloadTranscript(); return; }
  if (!SpeechRecognition) return toast('Live transcripts are not supported in this browser.', 'error');
  const recognition = new SpeechRecognition(); recognition.continuous = true; recognition.interimResults = true; recognition.lang = navigator.language || 'en-US';
  recognition.onresult = (event) => { for (let index = event.resultIndex; index < event.results.length; index++) if (event.results[index].isFinal) state.transcript += `${event.results[index][0].transcript.trim()}\n`; };
  recognition.onerror = () => toast('Transcript listening stopped.', 'error'); recognition.onend = () => { if (state.speechRecognition === recognition) { state.speechRecognition = null; $('#toggle-transcript')?.classList.remove('active'); } };
  recognition.start(); state.speechRecognition = recognition; $('#toggle-transcript').classList.add('active'); toast('Live transcript started. Click again to download it.');
}

async function downloadTranscript() {
  if (!state.transcript.trim()) return toast('No transcript has been captured yet.', 'error');
  const blob = new Blob([state.transcript], { type: 'text/plain;charset=utf-8' }); const name = `meeting-transcript-${new Date().toISOString().slice(0, 10)}.txt`; await rememberFile({ name, size: blob.size, type: blob.type, blob }); await uploadArtifact('transcript', blob, name); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = name; link.click(); window.setTimeout(() => URL.revokeObjectURL(link.href), 1000); state.transcript = '';
}

async function uploadArtifact(kind, blob, name) {
  if (!state.room || !blob?.size) return;
  const id = crypto.randomUUID(); const chunkSize = 600 * 1024; const total = Math.ceil(blob.size / chunkSize);
  for (let index = 0; index < total; index++) {
    const chunk = blob.slice(index * chunkSize, Math.min(blob.size, (index + 1) * chunkSize)); const data = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(',')[1]); reader.onerror = () => reject(reader.error); reader.readAsDataURL(chunk); });
    let uploaded = false; let lastError;
    for (let attempt = 1; attempt <= 3 && !uploaded; attempt++) {
      try { await api(`/api/rooms/${state.room.id}/artifacts`, { method: 'POST', body: JSON.stringify({ id, kind, name, type: blob.type, index, total, data }) }); uploaded = true; }
      catch (error) { lastError = error; if (attempt < 3) await new Promise((resolve) => window.setTimeout(resolve, attempt * 700)); }
    }
    if (!uploaded) throw lastError || new Error('Artifact upload failed.');
    toast(`${kind === 'recording' ? 'Recording' : 'Transcript'} upload: ${Math.round(((index + 1) / total) * 100)}%`);
  }
}

async function refreshWaitingParticipants() {
  if (!state.room || state.user?.id !== state.room.ownerId || state.waitingListLoading) return;
  state.waitingListLoading = true;
  try {
    const result = await api(`/api/rooms/${state.room.id}/waiting`);
    state.waitingParticipants = Array.isArray(result.waiting) ? result.waiting : [];
    const list = $('#people-list');
    if (list && state.activeTab === 'people') renderPeople();
  } catch {}
  finally { state.waitingListLoading = false; }
}

async function updateRoomSettings(settings) {
  try {
    const result = await api(`/api/rooms/${state.room.id}/settings`, { method: 'POST', body: JSON.stringify(settings) });
    state.room = result.room;
    state.waitingParticipants = result.waiting || [];
    updateMeetingUI();
    toast('Meeting settings updated.');
  } catch (error) { toast(error.message, 'error'); }
}

async function moderateRoom(action, peerId = '') {
  try {
    const result = await api(`/api/rooms/${state.room.id}/${action}`, { method: 'POST', body: JSON.stringify(peerId ? { peerId } : {}) });
    state.waitingParticipants = result.waiting || [];
    renderPeople();
    toast(action === 'reject' ? 'Participant rejected.' : action === 'admit-all' ? 'Waiting participants admitted.' : 'Participant admitted.');
  } catch (error) { toast(error.message, 'error'); }
}

function muteParticipant(peerId) {
  broadcast({ kind: 'host-mute', targetId: peerId });
  toast('Mute request sent.');
}

function muteAllParticipants() {
  broadcast({ kind: 'host-mute-all' });
  state.micOn = false;
  const track = state.localStream?.getAudioTracks()[0]; if (track) track.enabled = false;
  syncParticipantState({ micOn: false }); updateMeetingUI(); toast('Mute all request sent.');
}

function teardownMeeting() {
  if (state.recording) state.recorder?.stop();
  state.speechRecognition?.stop(); state.speechRecognition = null;
  clearInterval(state.pollTimer); clearInterval(state.presenceTimer); clearInterval(state.clockTimer); clearInterval(state.statsTimer);
  state.pollTimer = state.presenceTimer = state.clockTimer = state.statsTimer = null;
  for (const timer of state.recoveryTimers.values()) clearTimeout(timer);
  state.recoveryTimers.clear(); state.recoveryAttempts.clear();
  clearInterval(state.waitingPoll); state.waitingPoll = null;
  state.admissionResolver = null;
  $('#waiting-room-overlay')?.remove();
  if (state.room && state.peerId && state.socket?.connected) state.socket.emit('room:leave', { roomId: state.room.id, peerId: state.peerId });
  if (state.room && state.peerId) api(`/api/rooms/${state.room.id}/leave`, { method: 'POST', body: JSON.stringify({ peerId: state.peerId }) }).catch(() => {});
  for (const connection of state.connections.values()) connection.pc.close();
  state.connections.clear(); state.remotePeers.clear();
  state.localStream?.getTracks().forEach((track) => track.stop()); state.localStream = null;
  state.screenStream?.getTracks().forEach((track) => track.stop()); state.screenStream = null;
  $('#local-video').srcObject = null;
  $$('.remote-tile', $('#stage-grid')).forEach((tile) => tile.remove());
  $('#meeting-page').hidden = true;
  $('#whiteboard-modal').hidden = true;
  state.whiteboardTrigger = null;
  state.peerId = ''; state.startedAt = 0; state.screenSharing = false; state.socketRoomReady = false;
  state.waiting = false; state.waitingParticipants = [];
  state.handRaised = false; state.transcript = ''; state.recording = false; state.recorder = null;
  state.boardStrokes = [];
  state.room = null;
}

function confirmLeaveMeeting() {
  if (state.room) openModal('leave-modal');
}

async function leaveMeeting() {
  if (state.room) teardownMeeting();
  state.currentPage = 'home';
  renderPage('home');
  refreshWorkspaceRooms();
  toast('You left the meeting.');
}

function selectTab(tab) {
  state.activeTab = tab;
  $('#chat-panel').hidden = tab !== 'chat';
  $('#people-panel').hidden = tab !== 'people';
  $$('.aside-tab[role="tab"]').forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  if (tab === 'chat') { state.unread = false; $('#chat-dot').hidden = true; $('#chat-tab-dot').hidden = true; }
}

function sendRoomMessage(message) {
  const payload = { kind: 'chat', id: crypto.randomUUID(), sender: state.user.name, initials: state.user.initials, text: message, timestamp: Date.now() };
  if (state.connections.size && [...state.connections.values()].some((entry) => entry.channel?.readyState !== 'open')) {
    toast('Your room connection is still starting. Try again in a moment.', 'error');
    return false;
  }
  broadcast(payload);
  displayChatMessage(payload, true);
  return true;
}

function broadcast(payload) {
  const message = JSON.stringify(payload);
  let sent = 0;
  for (const entry of state.connections.values()) {
    if (entry.channel?.readyState === 'open') {
      try { entry.channel.send(message); sent++; } catch (error) { console.warn('A room message could not be sent', error); }
    }
  }
  return sent;
}

function handleRoomMessage(peer, raw) {
  let payload;
  try { payload = JSON.parse(raw); } catch { return; }
  if (payload.kind === 'host-mute' && payload.targetId === state.peerId || payload.kind === 'host-mute-all') {
    state.micOn = false;
    const track = state.localStream?.getAudioTracks()[0]; if (track) track.enabled = false;
    syncParticipantState({ micOn: false }); updateMeetingUI(); toast('The host muted your microphone.');
  } else if (payload.kind === 'participant-state' && payload.state && typeof payload.state === 'object') {
    const participant = state.remotePeers.get(peer.id);
    if (!participant) return;
    Object.assign(participant, payload.state);
    $(`[data-peer-id="${CSS.escape(peer.id)}"]`)?.classList.toggle('screen-share-tile', participant.screenSharing === true);
    updateMeetingUI();
  } else if (payload.kind === 'reaction' && typeof payload.reaction === 'string') {
    showReaction(payload.reaction, peer.name || 'A teammate');
  } else if (payload.kind === 'chat') {
    displayChatMessage({ ...payload, sender: peer.name, initials: peer.initials }, false);
    if (!state.chatOpen || state.activeTab !== 'chat') { state.unread = true; $('#chat-dot').hidden = false; $('#chat-tab-dot').hidden = false; }
  } else if (payload.kind === 'whiteboard:stroke') drawRemoteStroke(payload);
  else if (payload.kind === 'whiteboard:object' && payload.object) drawRemoteStroke(payload.object);
  else if (payload.kind === 'whiteboard:object-update' && payload.object?.id) {
    const index = state.boardStrokes.findIndex((stroke) => stroke.id === payload.object.id); if (index >= 0) state.boardStrokes[index] = payload.object;
    if (!$('#whiteboard-modal').hidden) redrawBoard();
  }
  else if (payload.kind === 'whiteboard:delete' && typeof payload.strokeId === 'string') {
    state.boardStrokes = state.boardStrokes.filter((stroke) => stroke.id !== payload.strokeId); if (state.boardSelection?.stroke.id === payload.strokeId) state.boardSelection = null; if (!$('#whiteboard-modal').hidden) redrawBoard(); updateWhiteboardHistoryControls();
  }
  else if (payload.kind === 'whiteboard:snapshot' && Array.isArray(payload.strokes)) {
    const strokes = new Map(state.boardStrokes.map((stroke) => [stroke.id, stroke]));
    for (const stroke of payload.strokes) if (stroke?.id && (Array.isArray(stroke.points) || stroke.type === 'text' || stroke.type === 'sticky')) strokes.set(stroke.id, stroke);
    state.boardStrokes = [...strokes.values()];
    updateWhiteboardHistoryControls();
    if (!$('#whiteboard-modal').hidden) redrawBoard();
  }
  else if (payload.kind === 'whiteboard:undo' && typeof payload.strokeId === 'string') {
    state.boardStrokes = state.boardStrokes.filter((stroke) => stroke.id !== payload.strokeId);
    if (!$('#whiteboard-modal').hidden) redrawBoard();
  }
  else if (payload.kind === 'whiteboard:redo' && payload.stroke?.id) {
    if (!state.boardStrokes.some((stroke) => stroke.id === payload.stroke.id)) state.boardStrokes.push(payload.stroke);
    if (!$('#whiteboard-modal').hidden) redrawBoard();
  }
  else if (payload.kind === 'whiteboard:clear') clearBoard(false);
  else if (payload.kind === 'file:start') {
    const expectedChunks = Math.max(1, Math.ceil(payload.size / (12 * 1024)));
    if (typeof payload.id !== 'string' || payload.id.length > 64 || !Number.isSafeInteger(payload.size) || payload.size < 0 || payload.size > 10 * 1024 * 1024 || payload.chunks !== expectedChunks) return;
    state.fileTransfers.set(payload.id, { name: String(payload.name || 'Shared file').slice(0, 180), type: String(payload.type || 'application/octet-stream').slice(0, 120), size: payload.size, senderName: peer.name, senderInitials: peer.initials, chunks: new Array(payload.chunks), received: 0 });
  } else if (payload.kind === 'file:chunk') receiveFileChunk(payload).catch((error) => toast(error.message, 'error'));
}

function displayChatMessage(message, own) {
  const container = $('#chat-messages');
  $('.chat-welcome', container)?.remove();
  const row = document.createElement('article'); row.className = 'chat-message';
  const avatar = document.createElement('span'); avatar.className = `avatar ${own ? 'avatar-mint' : 'avatar-lilac'}`; avatar.textContent = message.initials || '??';
  const body = document.createElement('div'); body.className = 'message-body';
  const meta = document.createElement('div'); meta.className = 'message-meta';
  const name = document.createElement('strong'); name.textContent = own ? 'You' : message.sender;
  const time = document.createElement('time'); time.textContent = new Date(message.timestamp || Date.now()).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const text = document.createElement('p'); text.textContent = message.text;
  meta.append(name, time); body.append(meta, text); row.append(avatar, body); container.append(row); container.scrollTop = container.scrollHeight;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function sendFile(file) {
  if (!state.connections.size) return toast('Invite someone before sharing a file.', 'error');
  if ([...state.connections.values()].some((entry) => entry.channel?.readyState !== 'open')) return toast('Wait for everyone’s room connection before sharing a file.', 'error');
  if (file.size > 10 * 1024 * 1024) return toast('Files can be up to 10 MB.', 'error');
  const id = crypto.randomUUID();
  const chunkSize = 12 * 1024;
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const total = Math.max(1, Math.ceil(bytes.length / chunkSize));
  broadcast({ kind: 'file:start', id, name: file.name, type: file.type || 'application/octet-stream', size: file.size, chunks: total });
  for (let index = 0; index < total; index++) {
    const piece = bytes.subarray(index * chunkSize, Math.min((index + 1) * chunkSize, bytes.length));
    let binary = '';
    for (let start = 0; start < piece.length; start += 8192) binary += String.fromCharCode(...piece.subarray(start, Math.min(start + 8192, piece.length)));
    broadcast({ kind: 'file:chunk', id, index, data: btoa(binary), last: index === total - 1 });
    await waitForDataChannels();
  }
  await rememberFile({ name: file.name, size: file.size, type: file.type, blob: file });
  const url = URL.createObjectURL(file);
  displayChatMessage({ sender: 'You', initials: state.user.initials, text: `Shared a file: ${file.name} (${formatBytes(file.size)})`, timestamp: Date.now() }, true);
  toast(`${file.name} shared with the room.`);
}

function waitForDataChannels() {
  const busy = [...state.connections.values()].filter((entry) => entry.channel?.readyState === 'open' && entry.channel.bufferedAmount > 512 * 1024);
  if (!busy.length) return Promise.resolve();
  return new Promise((resolve) => {
    let remaining = busy.length;
    for (const entry of busy) {
      entry.channel.bufferedAmountLowThreshold = 128 * 1024;
      entry.channel.onbufferedamountlow = () => { if (--remaining === 0) resolve(); };
    }
  });
}


async function receiveFileChunk(payload) {
  const transfer = state.fileTransfers.get(payload.id);
  if (!transfer || !Number.isSafeInteger(payload.index) || payload.index < 0 || payload.index >= transfer.chunks.length || typeof payload.data !== 'string' || transfer.chunks[payload.index]) return;
  let binary;
  try { binary = atob(payload.data); } catch { return; }
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  if (bytes.byteLength > 12 * 1024) return;
  transfer.chunks[payload.index] = bytes;
  transfer.received++;
  if (transfer.received < transfer.chunks.length) return;
  const blob = new Blob(transfer.chunks, { type: transfer.type });
  const url = URL.createObjectURL(blob);
  await rememberFile({ name: transfer.name, size: transfer.size, type: transfer.type, blob });
  const initials = transfer.senderInitials || '??';
  displayChatMessage({ sender: transfer.senderName || 'A teammate', initials, text: 'Shared a file: ' + transfer.name + ' (' + formatBytes(transfer.size) + ')', timestamp: Date.now() }, false);
  const lastMessage = $('.chat-message:last-child .message-body');
  const link = document.createElement('a'); link.className = 'message-file'; link.href = url; link.download = transfer.name;
  const icon = document.createElement('span'); icon.textContent = '↧';
  const label = document.createElement('span'); label.textContent = transfer.name + ' · ' + formatBytes(transfer.size);
  link.append(icon, label); lastMessage.append(link);
  state.fileTransfers.delete(payload.id);
  toast(transfer.name + ' is ready to download.');
}
function setCameraVideo() {
  const track = state.localStream?.getVideoTracks()[0];
  if (track) track.enabled = state.cameraOn;
  if (!track && state.cameraOn) ensureMedia('video');
  if (!state.cameraOn) { $('#local-video').style.display = 'none'; $('#local-placeholder').style.display = 'grid'; }
  else if (track) { $('#local-video').style.display = 'block'; $('#local-placeholder').style.display = 'none'; }
}

async function ensureMedia(kind) {
  if (!navigator.mediaDevices?.getUserMedia) return toast('Camera access requires a secure context such as localhost or HTTPS.', 'error');
  try {
    const stream = await navigator.mediaDevices.getUserMedia(kind === 'audio' ? { audio: true, video: false } : { audio: false, video: true });
    if (!state.localStream) state.localStream = stream; else stream.getTracks().forEach((track) => state.localStream.addTrack(track));
    $('#local-video').srcObject = state.localStream;
    $('#local-video').style.display = 'block'; $('#local-placeholder').style.display = 'none';
    for (const entry of state.connections.values()) {
      for (const track of stream.getTracks()) entry.pc.addTrack(track, stream);
      const offer = await entry.pc.createOffer(); await entry.pc.setLocalDescription(offer); await sendSignal(entry.peer.id, 'offer', entry.pc.localDescription.toJSON());
    }
  } catch (error) { toast(`Could not access ${kind}: ${error.message}`, 'error'); }
}

async function toggleScreenShare() {
  if (!navigator.mediaDevices?.getDisplayMedia) return toast('Screen sharing requires HTTPS or localhost.', 'error');
  if (state.screenSharing) return stopScreenShare();
  try {
    state.screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    const track = state.screenStream.getVideoTracks()[0];
    track.onended = stopScreenShare;
    state.screenSharing = true;
    syncParticipantState({ screenSharing: true });
    $('#local-video').srcObject = state.screenStream;
    $('#local-video').style.display = 'block'; $('#local-placeholder').style.display = 'none';
    for (const entry of state.connections.values()) {
      const sender = entry.pc.getSenders().find((item) => item.track?.kind === 'video');
      if (sender) await sender.replaceTrack(track);
    }
    updateMeetingUI(); toast('You are sharing your screen.');
  } catch (error) { if (error.name !== 'NotAllowedError') toast(`Screen sharing failed: ${error.message}`, 'error'); }
}

async function stopScreenShare() {
  if (!state.screenSharing) return;
  state.screenSharing = false;
  syncParticipantState({ screenSharing: false });
  state.screenStream?.getTracks().forEach((track) => track.stop()); state.screenStream = null;
  const cameraTrack = state.localStream?.getVideoTracks()[0] || null;
  for (const entry of state.connections.values()) {
    const sender = entry.pc.getSenders().find((item) => item.track?.kind === 'video');
    if (sender) await sender.replaceTrack(cameraTrack);
  }
  $('#local-video').srcObject = state.localStream;
  $('#local-video').style.display = cameraTrack && state.cameraOn ? 'block' : 'none';
  $('#local-placeholder').style.display = cameraTrack && state.cameraOn ? 'none' : 'grid';
  updateMeetingUI();
}

function openWhiteboard() {
  ensureWhiteboardTools();
  state.whiteboardTrigger = document.activeElement;
  $('#whiteboard-modal').hidden = false;
  resizeCanvas();
  $('#close-whiteboard').focus();
}

function ensureWhiteboardTools() {
  const tools = $('.whiteboard-tools');
  if (!tools || $('#board-undo')) return;
  const divider = $('.board-tool-divider', tools);
  const extras = document.createElement('span');
  extras.className = 'board-extra-tools';
  extras.innerHTML = `<span class="board-shape-tools"><button class="board-tool board-mode-tool" data-board-tool="line" type="button" title="Line" aria-label="Line tool">${premiumIcon('line')}</button><button class="board-tool board-mode-tool" data-board-tool="arrow" type="button" title="Arrow" aria-label="Arrow tool">${premiumIcon('arrow-right')}</button><button class="board-tool board-mode-tool" data-board-tool="rectangle" type="button" title="Rectangle" aria-label="Rectangle tool">${premiumIcon('rectangle')}</button><button class="board-tool board-mode-tool" data-board-tool="circle" type="button" title="Circle" aria-label="Circle tool">${premiumIcon('circle')}</button><button class="board-tool board-mode-tool" data-board-tool="highlighter" type="button" title="Highlighter" aria-label="Highlighter tool">${premiumIcon('pen')}</button></span><button class="board-tool" id="board-undo" type="button" title="Undo" aria-label="Undo last stroke">${premiumIcon('arrow-left')}</button><button class="board-tool" id="board-redo" type="button" title="Redo" aria-label="Redo last stroke">${premiumIcon('arrow-right')}</button><label class="board-color-control" title="Ink color"><span class="visually-hidden">Ink color</span><input id="board-color" type="color" value="${state.boardColor}" aria-label="Choose ink color"></label><select class="board-width-control" id="board-width" title="Stroke width" aria-label="Stroke width"><option value="2">Fine</option><option value="3" selected>Medium</option><option value="6">Bold</option><option value="10">Marker</option></select><button class="board-tool" id="board-grid" type="button" title="Toggle grid" aria-label="Toggle canvas grid" aria-pressed="true">${premiumIcon('grid')}</button>`;
  tools.insertBefore(extras, divider);
  const objectTools = document.createElement('span'); objectTools.className = 'board-object-tools';
  objectTools.innerHTML = `<button class="board-tool board-mode-tool" data-board-tool="select" type="button" title="Select / resize" aria-label="Select and move objects; shift-drag to resize">${premiumIcon('person')}</button><button class="board-tool board-mode-tool" data-board-tool="text" type="button" title="Text" aria-label="Add text">T</button><button class="board-tool board-mode-tool" data-board-tool="sticky" type="button" title="Sticky note" aria-label="Add sticky note">${premiumIcon('grid')}</button>`;
  tools.insertBefore(objectTools, extras);
  $('#board-undo').addEventListener('click', undoBoard);
  $('#board-redo').addEventListener('click', redoBoard);
  $$('.board-mode-tool', extras).forEach((button) => button.addEventListener('click', () => selectBoardTool(button.dataset.boardTool)));
  $('#board-color').addEventListener('input', (event) => { state.boardColor = event.target.value; $('.board-canvas-paper')?.style.setProperty('--board-ink', state.boardColor); selectBoardTool('pen'); });
  $('#board-width').addEventListener('change', (event) => { state.boardWidth = Number(event.target.value) || 3; });
  $('#board-grid').addEventListener('click', () => {
    state.boardGrid = !state.boardGrid;
    $('#whiteboard-modal').classList.toggle('no-grid', !state.boardGrid);
    $('#board-grid').setAttribute('aria-pressed', String(state.boardGrid));
  });
  updateWhiteboardHistoryControls();
  $('.board-canvas-paper')?.style.setProperty('--board-ink', state.boardColor);
}

function selectBoardTool(tool) {
  state.boardTool = tool;
  state.boardErase = false;
  $('#whiteboard-modal').classList.remove('erase-mode');
  $('#board-pen').classList.toggle('active', tool === 'pen');
  $('#board-erase').classList.remove('active');
  $$('.board-mode-tool').forEach((button) => button.classList.toggle('active', button.dataset.boardTool === tool));
}

function updateWhiteboardHistoryControls() {
  $('#board-undo')?.toggleAttribute('disabled', state.boardStrokes.length === 0);
  $('#board-redo')?.toggleAttribute('disabled', state.boardRedo.length === 0);
}

function undoBoard() {
  const stroke = state.boardStrokes.pop();
  if (!stroke) return;
  state.boardRedo.push(stroke);
  broadcast({ kind: 'whiteboard:undo', strokeId: stroke.id });
  redrawBoard(); updateWhiteboardHistoryControls();
}

function redoBoard() {
  const stroke = state.boardRedo.pop();
  if (!stroke) return;
  state.boardStrokes.push(stroke);
  broadcast({ kind: 'whiteboard:redo', stroke });
  redrawBoard(); updateWhiteboardHistoryControls();
}

function resizeCanvas() {
  const canvas = $('#whiteboard-canvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  const context = canvas.getContext('2d'); context.scale(dpr, dpr); context.lineCap = 'round'; context.lineJoin = 'round'; context.lineWidth = state.boardWidth;
  redrawBoard();
}

function canvasPoint(event) {
  const rect = $('#whiteboard-canvas').getBoundingClientRect();
  return { x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)), y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)) };
}

function startBoardStroke(event) {
  if (event.button !== 0) return;
  const point = canvasPoint(event);
  if (state.boardTool === 'text' || state.boardTool === 'sticky') {
    const text = window.prompt(state.boardTool === 'sticky' ? 'Sticky note text' : 'Text to add');
    if (!text?.trim()) return;
    const object = { id: crypto.randomUUID(), type: state.boardTool, x: point.x, y: point.y, width: state.boardTool === 'sticky' ? .24 : .3, height: state.boardTool === 'sticky' ? .14 : .08, text: text.trim().slice(0, 240), color: state.boardColor };
    state.boardStrokes.push(object); state.boardRedo = []; broadcast({ kind: 'whiteboard:object', object }); redrawBoard(); updateWhiteboardHistoryControls(); return;
  }
  if (state.boardTool === 'select') {
    const selected = [...state.boardStrokes].reverse().find((stroke) => objectContainsPoint(stroke, point));
    if (!selected) return;
    state.boardSelection = { stroke: selected, start: point, resizing: event.shiftKey, original: selected.points?.map((item) => ({ ...item })) || { x: selected.x, y: selected.y, width: selected.width, height: selected.height } }; state.boardDrawing = true; return;
  }
  event.currentTarget.setPointerCapture(event.pointerId);
  state.boardDrawing = true;
  state.currentStroke = [point];
}

function objectContainsPoint(stroke, point) {
  if (stroke.type === 'text' || stroke.type === 'sticky') return point.x >= stroke.x && point.x <= stroke.x + stroke.width && point.y >= stroke.y && point.y <= stroke.y + stroke.height;
  if (!Array.isArray(stroke.points)) return false;
  const xs = stroke.points.map((item) => item.x); const ys = stroke.points.map((item) => item.y);
  return point.x >= Math.min(...xs) - .025 && point.x <= Math.max(...xs) + .025 && point.y >= Math.min(...ys) - .025 && point.y <= Math.max(...ys) + .025;
}

function shapePoints(tool, start, end) {
  if (tool === 'line' || tool === 'highlighter') return [start, end];
  if (tool === 'arrow') {
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    const size = .025;
    return [start, end, { x: end.x - size * Math.cos(angle - Math.PI / 6), y: end.y - size * Math.sin(angle - Math.PI / 6) }, end, { x: end.x - size * Math.cos(angle + Math.PI / 6), y: end.y - size * Math.sin(angle + Math.PI / 6) }];
  }
  if (tool === 'rectangle') return [start, { x: end.x, y: start.y }, end, { x: start.x, y: end.y }, start];
  if (tool === 'circle') {
    const radius = Math.hypot(end.x - start.x, end.y - start.y);
    return Array.from({ length: 33 }, (_, index) => { const angle = (index / 32) * Math.PI * 2; return { x: start.x + radius * Math.cos(angle), y: start.y + radius * Math.sin(angle) }; });
  }
  return [start, end];
}

function moveBoardStroke(event) {
  if (!state.boardDrawing) return;
  const point = canvasPoint(event);
  if (state.boardSelection) {
    const selection = state.boardSelection; const dx = point.x - selection.start.x; const dy = point.y - selection.start.y;
    if (Array.isArray(selection.original)) {
      if (selection.resizing) {
        const minX = Math.min(...selection.original.map((item) => item.x)); const maxX = Math.max(...selection.original.map((item) => item.x)); const minY = Math.min(...selection.original.map((item) => item.y)); const maxY = Math.max(...selection.original.map((item) => item.y));
        const scaleX = Math.max(.05, (maxX - minX + dx) / Math.max(.05, maxX - minX)); const scaleY = Math.max(.05, (maxY - minY + dy) / Math.max(.05, maxY - minY));
        selection.stroke.points = selection.original.map((item) => ({ x: minX + (item.x - minX) * scaleX, y: minY + (item.y - minY) * scaleY }));
      } else selection.stroke.points = selection.original.map((item) => ({ x: item.x + dx, y: item.y + dy }));
    } else if (selection.resizing) { selection.stroke.width = Math.max(.08, selection.original.width + dx); selection.stroke.height = Math.max(.05, selection.original.height + dy); }
    else { selection.stroke.x = selection.original.x + dx; selection.stroke.y = selection.original.y + dy; }
    redrawBoard(); return;
  }
  state.currentStroke.push(point);
  if (state.boardTool !== 'pen' && !state.boardErase) {
    redrawBoard();
    paintBoardStroke({ points: shapePoints(state.boardTool, state.currentStroke[0], point), color: state.boardTool === 'highlighter' ? `${state.boardColor}99` : state.boardColor, width: state.boardTool === 'highlighter' ? Math.max(10, state.boardWidth * 3) : state.boardWidth });
    return;
  }
  const canvas = $('#whiteboard-canvas'); const rect = canvas.getBoundingClientRect();
  const context = canvas.getContext('2d'); context.beginPath();
  const previous = state.currentStroke[state.currentStroke.length - 2];
  context.moveTo(previous.x * rect.width, previous.y * rect.height); context.lineTo(point.x * rect.width, point.y * rect.height);
  context.strokeStyle = state.boardErase ? '#ffffff' : state.boardColor; context.lineWidth = state.boardErase ? 20 : state.boardWidth; context.stroke();
}

function endBoardStroke() {
  if (!state.boardDrawing) return;
  state.boardDrawing = false;
  if (state.boardSelection) { const selected = state.boardSelection.stroke; broadcast({ kind: 'whiteboard:object-update', object: selected }); state.boardSelection = { stroke: selected, start: null, resizing: false, original: selected.points?.map((item) => ({ ...item })) || { x: selected.x, y: selected.y, width: selected.width, height: selected.height } }; redrawBoard(); return; }
  if (state.currentStroke.length > 1) {
    const points = state.boardErase || state.boardTool === 'pen' ? state.currentStroke : shapePoints(state.boardTool, state.currentStroke[0], state.currentStroke.at(-1));
    const highlighter = state.boardTool === 'highlighter';
    const stroke = { id: crypto.randomUUID(), points, color: state.boardErase ? '#ffffff' : highlighter ? `${state.boardColor}99` : state.boardColor, width: state.boardErase ? 20 : highlighter ? Math.max(10, state.boardWidth * 3) : state.boardWidth };
    state.boardStrokes.push(stroke);
    state.boardRedo = [];
    broadcast({ kind: 'whiteboard:stroke', ...stroke });
    updateWhiteboardHistoryControls();
  }
  state.currentStroke = [];
}

function drawRemoteStroke(payload) {
  if ((payload.type !== 'text' && payload.type !== 'sticky') && (!Array.isArray(payload.points) || payload.points.length < 2)) return;
  if (payload.id && !state.boardStrokes.some((stroke) => stroke.id === payload.id)) state.boardStrokes.push(payload);
  updateWhiteboardHistoryControls();
  if (!$('#whiteboard-modal').hidden) paintBoardStroke(payload);
}

function paintBoardStroke(payload) {
  const canvas = $('#whiteboard-canvas'); const rect = canvas.getBoundingClientRect(); const context = canvas.getContext('2d');
  if (payload.type === 'text' || payload.type === 'sticky') {
    const x = payload.x * rect.width; const y = payload.y * rect.height; const width = payload.width * rect.width; const height = payload.height * rect.height;
    context.fillStyle = payload.type === 'sticky' ? '#fff0a8' : '#ffffff'; context.strokeStyle = payload.color || '#456b4a'; context.lineWidth = 1;
    if (payload.type === 'sticky') { context.fillRect(x, y, width, height); context.strokeRect(x, y, width, height); }
    context.fillStyle = payload.color || '#25352b'; context.font = `${Math.max(12, Math.round(rect.width * .014))}px sans-serif`;
    const words = String(payload.text || '').split(/\s+/); let line = ''; let lineY = y + Math.max(18, rect.width * .02); const lineHeight = Math.max(18, rect.width * .02);
    for (const word of words) { const test = line ? `${line} ${word}` : word; if (context.measureText(test).width > width - 18 && line) { context.fillText(line, x + 9, lineY); line = word; lineY += lineHeight; } else line = test; }
    if (line) context.fillText(line, x + 9, lineY); return;
  }
  context.beginPath(); context.lineCap = 'round'; context.lineJoin = 'round'; context.lineWidth = payload.width || 3; context.strokeStyle = payload.color || '#456b4a';
  context.moveTo(payload.points[0].x * rect.width, payload.points[0].y * rect.height);
  for (const point of payload.points.slice(1)) context.lineTo(point.x * rect.width, point.y * rect.height);
  context.stroke();
}

function redrawBoard() {
  const canvas = $('#whiteboard-canvas');
  if (!canvas || !canvas.width || !canvas.height) return;
  const rect = canvas.getBoundingClientRect(); const context = canvas.getContext('2d');
  context.clearRect(0, 0, rect.width, rect.height);
  for (const stroke of state.boardStrokes) paintBoardStroke(stroke);
  if (state.boardSelection?.stroke) {
    const stroke = state.boardSelection.stroke; const points = stroke.points || [{ x: stroke.x, y: stroke.y }, { x: stroke.x + stroke.width, y: stroke.y + stroke.height }];
    const xs = points.map((point) => point.x * rect.width); const ys = points.map((point) => point.y * rect.height); const left = Math.min(...xs) - 5; const top = Math.min(...ys) - 5; const width = Math.max(...xs) - Math.min(...xs) + 10; const height = Math.max(...ys) - Math.min(...ys) + 10;
    context.save(); context.strokeStyle = '#5865F2'; context.setLineDash([5, 4]); context.strokeRect(left, top, width, height); context.setLineDash([]); context.fillStyle = '#5865F2'; [[left, top], [left + width, top], [left, top + height], [left + width, top + height]].forEach(([x, y]) => context.fillRect(x - 4, y - 4, 8, 8)); context.restore();
  }
}

function clearBoard(announce = true) {
  const canvas = $('#whiteboard-canvas'); const context = canvas.getContext('2d');
  context.clearRect(0, 0, canvas.width, canvas.height);
  state.boardStrokes = [];
  state.boardRedo = [];
  if (announce) broadcast({ kind: 'whiteboard:clear' });
  updateWhiteboardHistoryControls();
}

function deleteSelectedBoardObject() {
  const selected = state.boardSelection?.stroke;
  if (!selected) return;
  state.boardStrokes = state.boardStrokes.filter((stroke) => stroke.id !== selected.id); state.boardSelection = null; state.boardRedo = [];
  broadcast({ kind: 'whiteboard:delete', strokeId: selected.id }); redrawBoard(); updateWhiteboardHistoryControls();
}

function duplicateSelectedBoardObject() {
  const selected = state.boardSelection?.stroke;
  if (!selected) return;
  const copy = structuredClone(selected); copy.id = crypto.randomUUID();
  if (Array.isArray(copy.points)) copy.points = copy.points.map((point) => ({ x: Math.min(1, point.x + .025), y: Math.min(1, point.y + .025) }));
  else { copy.x = Math.min(1 - copy.width, copy.x + .025); copy.y = Math.min(1 - copy.height, copy.y + .025); }
  state.boardStrokes.push(copy); state.boardSelection = { stroke: copy, start: null, resizing: false, original: copy.points?.map((item) => ({ ...item })) || { x: copy.x, y: copy.y, width: copy.width, height: copy.height } }; broadcast({ kind: copy.type ? 'whiteboard:object' : 'whiteboard:stroke', ...(copy.type ? { object: copy } : copy) }); redrawBoard(); updateWhiteboardHistoryControls();
}

function closeBoard() {
  $('#whiteboard-modal').hidden = true;
  const trigger = state.whiteboardTrigger;
  state.whiteboardTrigger = null;
  if (trigger instanceof HTMLElement && trigger.isConnected && !trigger.closest('[hidden]')) trigger.focus();
}

async function copyText(value, label) {
  try { await navigator.clipboard.writeText(value); toast(`${label} copied.`); }
  catch { const input = $('#invite-link-input'); input.value = value; input.select(); document.execCommand('copy'); toast(`${label} copied.`); }
}

function inviteLink(room = state.room) { return room ? `${location.origin}/?room=${encodeURIComponent(room.id)}` : ''; }

function openInvite(room = state.room, beforeStart = false) {
  if (!room) return;
  $('#invite-link-input').value = inviteLink(room);
  $('#invite-room-code').textContent = room.id;
  $('#invite-title').textContent = beforeStart ? 'Your meeting is ready to share' : 'Bring someone in';
  $('#invite-description').textContent = beforeStart
    ? 'Share this link now. Your meeting starts when you select Start meeting.'
    : "Send this link to anyone you'd like to meet with.";
  $('#start-created-meeting').hidden = !beforeStart;
  openModal('invite-modal');
}

async function signOut(showToast = true) {
  try { if (state.csrfToken) await api('/api/auth/logout', { method: 'POST', body: '{}' }); } catch {}
  if (state.room) teardownMeeting();
  state.socket?.disconnect(); state.socket = null;
  state.user = null; state.csrfToken = '';
  history.replaceState(null, '', '/');
  showWelcome(true);
  if (showToast) toast('You have signed out.');
}

function attachEvents() {
  ensureInteractionControls();
  ensureMeetingTools();
  window.addEventListener('online', () => { if (state.room) { toast('Connection restored. Rejoining the meeting.'); connectRoomSocket(); for (const peerId of state.connections.keys()) schedulePeerRecovery(peerId); } });
  window.addEventListener('offline', () => toast('You are offline. Reconnecting when the network returns.', 'error'));
  upgradePremiumIcons();
  navigator.mediaDevices?.addEventListener?.('devicechange', refreshLobbyDevices);
  $$('[data-theme-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', () => window.MeetingTheme?.toggle());
  });
  $$('[data-welcome-auth]').forEach((button) => {
    button.addEventListener('click', () => {
      const intent = button.dataset.welcomeAuth;
      showAuth(intent === 'login' ? 'login' : 'register');
      if (intent === 'guest') requestAnimationFrame(() => $('#guest-name')?.focus({ preventScroll: false }));
    });
  });
  $('#auth-back-home').addEventListener('click', () => {
    history.replaceState(null, '', '/');
    showWelcome(true);
  });
  $('#welcome-privacy').addEventListener('click', () => openModal('security-modal'));
  $('#auth-mode-toggle').addEventListener('click', () => {
    setAuthMode(state.authMode === 'register' ? 'login' : (state.authMode === 'login' ? 'register' : 'login'));
  });
  $('#auth-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data = Object.fromEntries(form.entries());
    const submitButton = $('button[type="submit"]', event.currentTarget);
    $('#auth-error').textContent = '';
    setAuthStatus('');
    setBusy(submitButton, true);
    try {
      if (state.authMode === 'register') {
        const result = await api('/api/auth/register', { method: 'POST', body: JSON.stringify({ name: data.name, email: data.email, password: data.password }) });
        $('#auth-form [name="email"]').value = data.email;
        $('#auth-form [name="password"]').value = '';
        setAuthMode('login');
        setAuthStatus(result.delivery === 'console'
          ? 'Account created. Copy the verification link from the server terminal, then open it before signing in.'
          : `Account created. Check ${result.email || data.email} for a verification link before signing in.`);
      } else if (state.authMode === 'login') {
        await enterWithAuth('/api/auth/login', { email: data.email, password: data.password });
      } else if (state.authMode === 'forgot') {
        const result = await api('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email: data.email }) });
        setAuthStatus(result.delivery === 'console' ? `${result.message} In local development, any reset link appears in the server terminal.` : result.message);
      } else if (state.authMode === 'reset') {
        if (data.password !== data.confirmPassword) throw new Error('The passwords do not match.');
        const result = await api('/api/auth/reset-password', { method: 'POST', body: JSON.stringify({ token: state.resetToken, password: data.password }) });
        state.resetToken = '';
        history.replaceState(null, '', '/');
        setAuthMode('login');
        $('#auth-form [name="password"]').value = '';
        $('#auth-form [name="confirmPassword"]').value = '';
        setAuthStatus(result.message);
      }
    } catch (error) {
      if (state.authMode === 'forgot') setAuthStatus(error.message, 'error');
      else $('#auth-error').textContent = error.message;
    } finally {
      setBusy(submitButton, false);
    }
  });
  $('#forgot-password-link').addEventListener('click', () => {
    const email = $('#auth-form [name="email"]').value;
    setAuthMode('forgot');
    $('#auth-form [name="email"]').value = email;
  });
  $('#resend-verification-link').addEventListener('click', async () => {
    const email = $('#auth-form [name="email"]').value.trim();
    if (!email) { setAuthStatus('Enter your email address first.', 'error'); return; }
    const resendButton = $('#resend-verification-link');
    setBusy(resendButton, true);
    try {
      const result = await api('/api/auth/resend-verification', { method: 'POST', body: JSON.stringify({ email }) });
      setAuthStatus(result.delivery === 'console' ? `${result.message} In local development, any verification link appears in the server terminal.` : result.message);
    } catch (error) { setAuthStatus(error.message, 'error'); }
    finally { setBusy(resendButton, false); }
  });
  $('#guest-join-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    $('#guest-error').textContent = '';
    const submitButton = $('button[type="submit"]', event.currentTarget);
    setBusy(submitButton, true);
    try {
      await joinAsGuest($('#guest-name').value.trim(), $('#guest-room-code').value.trim().toUpperCase());
    } catch (error) { $('#guest-error').textContent = error.message; }
    finally { setBusy(submitButton, false); }
  });
  $('.password-toggle').addEventListener('click', (event) => {
    const input = $('#auth-form [name="password"]');
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    event.currentTarget.textContent = visible ? 'Hide' : 'Show';
    event.currentTarget.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    event.currentTarget.setAttribute('aria-pressed', String(visible));
  });
  $('#new-meeting').addEventListener('click', () => openModal('meeting-modal'));
  $('#workspace-info').addEventListener('click', () => toast('Studio North is your current workspace.'));
  $('#help-button').addEventListener('click', () => openModal('help-modal'));
  $('#help-privacy').addEventListener('click', () => openModal('security-modal'));
  $('#show-meetings').addEventListener('click', () => renderPage('meetings'));
  $('#hero-start').addEventListener('click', () => openModal('meeting-modal'));
  $('#quick-new').addEventListener('click', () => openModal('meeting-modal'));
  $('#hero-join').addEventListener('click', () => openModal('join-modal'));
  $('#upcoming-start').addEventListener('click', () => openModal('meeting-modal'));
  $('#dashboard-join-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const input = $('#dashboard-room-code');
    const code = input.value.trim().toUpperCase();
    if (!code) return;
    const submitButton = $('button[type="submit"]', event.currentTarget);
    input.value = '';
    setBusy(submitButton, true);
    try { await joinRoom(code); }
    finally { setBusy(submitButton, false); }
  });
  $('#meeting-form').addEventListener('submit', async (event) => {
    event.preventDefault(); $('#meeting-error').textContent = '';
    const submitButton = $('button[type="submit"]', event.currentTarget);
    const name = $('#room-name-input').value.trim() || 'Quick team sync';
    setBusy(submitButton, true); closeModal();
    try { await createAndJoinRoom(name); }
    finally { setBusy(submitButton, false); }
  });
  $('#join-form').addEventListener('submit', async (event) => {
    event.preventDefault(); $('#join-error').textContent = '';
    const submitButton = $('button[type="submit"]', event.currentTarget);
    const code = $('#room-code-input').value.trim().toUpperCase();
    setBusy(submitButton, true); closeModal();
    try { await joinRoom(code); }
    finally { setBusy(submitButton, false); }
  });
  $('#quick-board').addEventListener('click', async () => { await createAndJoinRoom('Ideas workshop', true); if (state.room) openWhiteboard(); });
  $$('.nav-item').forEach((item) => item.addEventListener('click', () => renderPage(item.dataset.view)));
  $('#view-all-meetings').addEventListener('click', () => renderPage('history'));
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const joinButton = target?.closest('[data-join-room-id]');
    if (joinButton) { joinRoom(joinButton.dataset.joinRoomId); return; }
    const action = target?.closest('[data-open-action]')?.dataset.openAction;
    if (action === 'board') createAndJoinRoom('Ideas workshop', true).then(() => { if (state.room) openWhiteboard(); });
    else if (action === 'retryRooms') refreshWorkspaceRooms();
    else if (action === 'retryMeetings') loadRoomHistory($('#meeting-history'), { activeOnly: state.currentPage === 'meetings' });
    else if (action === 'meeting') openModal('meeting-modal');
  });
  $('#add-room').addEventListener('click', () => openModal('meeting-modal'));
  $('#back-home').addEventListener('click', confirmLeaveMeeting);
  $('#leave-meeting').addEventListener('click', confirmLeaveMeeting);
  $('#confirm-leave').addEventListener('click', () => { closeModal(); leaveMeeting(); });
  $('#cancel-leave').addEventListener('click', closeModal);
  $('#meeting-invite').addEventListener('click', openInvite);
  $('#copy-room-code-shortcut').addEventListener('click', () => copyText(state.room?.id || '', 'Room code'));
  $('#chat-invite').addEventListener('click', openInvite);
  $('#empty-invite').addEventListener('click', openInvite);
  $('#people-invite').addEventListener('click', openInvite);
  $('#invite-teammate').addEventListener('click', () => state.room ? openInvite() : openModal('meeting-modal'));
  $('#copy-invite').addEventListener('click', () => copyText($('#invite-link-input').value, 'Invite link'));
  $('#copy-code').addEventListener('click', () => copyText($('#invite-room-code').textContent, 'Room code'));
  $('#start-created-meeting').addEventListener('click', () => {
    const room = state.pendingRoom;
    if (!room) return;
    state.pendingRoom = null;
    closeModal();
    joinRoom(room.id);
  });
  $('#toggle-mic').addEventListener('click', async () => {
    state.micOn = !state.micOn;
    const track = state.localStream?.getAudioTracks()[0];
    if (track) track.enabled = state.micOn;
    else if (state.micOn) await ensureMedia('audio');
    syncParticipantState({ micOn: state.micOn });
    updateMeetingUI();
  });
  $('#toggle-camera').addEventListener('click', () => { state.cameraOn = !state.cameraOn; setCameraVideo(); syncParticipantState({ cameraOn: state.cameraOn }); updateMeetingUI(); });
  $('#share-screen').addEventListener('click', toggleScreenShare);
  $('#open-whiteboard').addEventListener('click', openWhiteboard);
  $('#close-whiteboard').addEventListener('click', closeBoard);
  $('#board-clear').addEventListener('click', () => clearBoard(true));
  $('#board-pen').addEventListener('click', () => {
    state.boardTool = 'pen';
    state.boardErase = false;
    $('#whiteboard-modal').classList.remove('erase-mode');
    $('#board-pen').classList.add('active'); $('#board-pen').setAttribute('aria-pressed', 'true');
    $('#board-erase').classList.remove('active'); $('#board-erase').setAttribute('aria-pressed', 'false');
  });
  $('#board-erase').addEventListener('click', () => {
    state.boardTool = 'erase';
    state.boardErase = true;
    $('#whiteboard-modal').classList.add('erase-mode');
    $('#board-erase').classList.add('active'); $('#board-erase').setAttribute('aria-pressed', 'true');
    $('#board-pen').classList.remove('active'); $('#board-pen').setAttribute('aria-pressed', 'false');
  });
  $('#whiteboard-canvas').addEventListener('pointerdown', startBoardStroke);
  $('#whiteboard-canvas').addEventListener('pointermove', moveBoardStroke);
  $('#whiteboard-canvas').addEventListener('pointerup', endBoardStroke);
  $('#whiteboard-canvas').addEventListener('pointercancel', endBoardStroke);
  $('#toggle-chat').addEventListener('click', () => {
    state.chatOpen = !state.chatOpen;
    $('#meeting-aside').hidden = !state.chatOpen;
    if (state.chatOpen) selectTab('chat');
    updateMeetingUI();
  });
  $('#toggle-participants').addEventListener('click', () => {
    state.chatOpen = true; $('#meeting-aside').hidden = false; selectTab('people'); updateMeetingUI();
  });
  $('#close-aside').addEventListener('click', () => {
    state.chatOpen = false; $('#meeting-aside').hidden = true; updateMeetingUI(); $('#toggle-chat').focus();
  });
  $$('.aside-tab[role="tab"]').forEach((button) => button.addEventListener('click', () => {
    state.chatOpen = true; $('#meeting-aside').hidden = false; selectTab(button.dataset.tab); updateMeetingUI();
  }));
  $('#meeting-aside').addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || !event.target.matches('[role="tab"]')) return;
    event.preventDefault();
    const tabs = $$('.aside-tab[role="tab"]');
    const currentIndex = tabs.indexOf(event.target);
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    next.focus(); next.click();
  });
  $('#send-message').addEventListener('click', submitChat);
  $('#chat-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') submitChat(); });
  $('#attach-file').addEventListener('click', () => $('#file-input').click());
  $('#file-input').addEventListener('change', async (event) => {
    const file = event.currentTarget.files?.[0]; event.currentTarget.value = '';
    if (file) { try { await sendFile(file); } catch (error) { toast(error.message, 'error'); } }
  });
  $('#meeting-security').addEventListener('click', () => openModal('security-modal'));
  $('#security-details').addEventListener('click', () => openModal('security-modal'));
  $('#auth-privacy-link').addEventListener('click', (event) => {
    event.preventDefault();
    openModal('security-modal');
  });
  $('#profile-menu').addEventListener('click', openProfile);
  $('#topbar-avatar').addEventListener('click', openProfile);
  $('#sign-out').addEventListener('click', () => signOut());
  $$('[data-close-modal]').forEach((button) => button.addEventListener('click', closeModal));
  $('#modal-backdrop').addEventListener('click', (event) => { if (event.target === $('#modal-backdrop')) closeModal(); });
  window.addEventListener('keydown', (event) => {
    const lobbyOverlay = $('#join-lobby-modal');
    const waitingOverlay = $('#waiting-room-overlay');
    const activeDialog = !$('#whiteboard-modal').hidden
      ? $('#whiteboard-modal')
      : (lobbyOverlay && !lobbyOverlay.hidden ? $('.join-lobby-card')
        : (waitingOverlay && !waitingOverlay.hidden ? $('.waiting-room-card')
          : (!$('#modal-backdrop').hidden ? $('.modal-card:not([hidden])') : null)));
    if (event.key === 'Escape') {
      if (!$('#whiteboard-modal').hidden) closeBoard();
      else if (lobbyOverlay && !lobbyOverlay.hidden) finishJoinLobby(null);
      else if (waitingOverlay && !waitingOverlay.hidden) finishAdmission({ status: 'cancelled' });
      else if (!$('#modal-backdrop').hidden) closeModal();
    }
    if (!$('#whiteboard-modal').hidden && (event.key === 'Delete' || event.key === 'Backspace')) { event.preventDefault(); deleteSelectedBoardObject(); }
    if (!$('#whiteboard-modal').hidden && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'd') { event.preventDefault(); duplicateSelectedBoardObject(); }
    if (event.key === 'Tab' && activeDialog) {
      const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', activeDialog)
        .filter((element) => !element.closest('[hidden]'));
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !activeDialog.contains(document.activeElement))) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !activeDialog.contains(document.activeElement))) {
          event.preventDefault(); first.focus();
        }
      } else {
        event.preventDefault(); activeDialog.focus();
      }
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openModal('meeting-modal'); }
  });
  window.addEventListener('resize', () => { if (!$('#whiteboard-modal').hidden) resizeCanvas(); });
  window.addEventListener('beforeunload', () => {
    if (state.room && state.peerId) fetch(`/api/rooms/${state.room.id}/leave`, { method: 'POST', keepalive: true, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrfToken }, body: JSON.stringify({ peerId: state.peerId }) }).catch(() => {});
  });
}

function submitChat() {
  const input = $('#chat-input'); const text = input.value.trim();
  if (!text) return;
  if (sendRoomMessage(text)) input.value = '';
  input.focus();
}

function openProfile() {
  $('#profile-email').textContent = state.user?.guest ? 'Guest access · no account required' : (state.user?.email || '');
  openModal('profile-modal');
}

function initWelcomeParallax() {
  const root = $('#welcome-view');
  if (!root) return () => {};
  const layers = $$('[data-parallax-speed]', root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let frame = 0;

  const render = () => {
    frame = 0;
    for (const layer of layers) {
      if (root.hidden || reducedMotion?.matches) {
        layer.style.removeProperty('translate');
        continue;
      }
      const section = layer.closest('[data-parallax-section]') || root;
      const speed = Number.parseFloat(layer.dataset.parallaxSpeed) || 0;
      const sectionCenter = section.getBoundingClientRect().top + section.offsetHeight / 2;
      const offset = Math.max(-24, Math.min(24, (window.innerHeight / 2 - sectionCenter) * speed));
      layer.style.translate = `0 ${Math.round(offset * 10) / 10}px`;
    }
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(render);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', schedule, { passive: true });
  if (reducedMotion?.addEventListener) reducedMotion.addEventListener('change', schedule);
  else reducedMotion?.addListener?.(schedule);
  schedule();
  return schedule;
}

function initWelcomeVideo() {
  const video = $('.welcome-scene-backdrop');
  const root = $('#welcome-view');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (!video || !root) return () => {};
  const sync = () => {
    if (root.hidden || document.visibilityState === 'hidden' || reducedMotion?.matches) {
      video.pause();
      return;
    }
    const playback = video.play();
    if (playback?.catch) playback.catch(() => {});
  };
  document.addEventListener('visibilitychange', sync);
  if (reducedMotion?.addEventListener) reducedMotion.addEventListener('change', sync);
  else reducedMotion?.addListener?.(sync);
  sync();
  return sync;
}

async function init() {
  window.MeetingTheme?.sync();
  attachEvents();
  updateWelcomeParallax = initWelcomeParallax();
  updateWelcomeVideo = initWelcomeVideo();
  const authVideo = $('.auth-art-video');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (authVideo) {
    const syncAuthVideo = () => updateAuthVideo(reducedMotion);
    syncAuthVideo();
    if (reducedMotion?.addEventListener) reducedMotion.addEventListener('change', syncAuthVideo);
    else reducedMotion?.addListener?.(syncAuthVideo);
  }
  const query = new URLSearchParams(location.search);
  const linkToken = new URLSearchParams(location.hash.replace(/^#/, ''));
  const verificationToken = query.get('verify') || linkToken.get('verify');
  const resetToken = query.get('reset') || linkToken.get('reset');
  const roomCode = query.get('room');
  const route = location.pathname.replace(/\/+$/, '').toLowerCase();
  const welcomeRoute = route === '' || route === '/index.html';
  if (welcomeRoute && !verificationToken && !resetToken && !roomCode) showWelcome();
  if (verificationToken) {
    history.replaceState(null, '', '/');
    showAuth('login');
    setAuthStatus('Checking your verification link...');
    try {
      await api('/api/auth/verify-email', { method: 'POST', body: JSON.stringify({ token: verificationToken }) });
      setAuthStatus('Your email is verified. Sign in to continue.');
    } catch (error) { setAuthStatus(error.message, 'error'); }
    return;
  }
  if (resetToken) {
    history.replaceState(null, '', '/');
    state.resetToken = resetToken;
    showAuth('reset');
    return;
  }
  try {
    const session = await api('/api/session');
    state.user = session.user; state.csrfToken = session.csrfToken; showApp();
    if (roomCode) { history.replaceState(null, '', '/'); await joinRoom(roomCode); }
  } catch {
    const adminRoute = pageFromPath() === 'admin';
    if (adminRoute || roomCode || !welcomeRoute) {
      showAuth(adminRoute ? 'login' : 'register');
      if (adminRoute) setAuthStatus('Sign in with an authorized admin account to open the dashboard.');
      if (roomCode) $('#guest-room-code').value = roomCode.toUpperCase();
    } else if ($('#welcome-view').hidden && $('#auth-view').hidden) {
      showWelcome();
    }
  }
}

init();
