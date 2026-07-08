import { deleteCurrentAccount, signInWithEmail, signOut, signUpWithCredentials, getSessionUser, onAuthChanged } from './auth.js';
import { ensureProfile, getLeaderboard, getOwnRank, saveGameResult } from './database.js';
import { QuizApp } from './game.js';
import { renderProfile } from './profile.js';

let app = null;
let activeUser = null;
let activeProfile = null;
let leaderboardLimit = 10;
let authMode = 'login';
let isGuestMode = false;

const authOverlay = document.getElementById('auth-overlay');
const authForm = document.getElementById('auth-form');
const authFeedback = document.getElementById('auth-feedback');
const authUsername = document.getElementById('auth-username');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authPasswordConfirm = document.getElementById('auth-password-confirm');
const authConfirmWrap = document.getElementById('auth-confirm-wrap');
const authSubmitBtn = document.getElementById('auth-submit-btn');
const authLoginTab = document.getElementById('auth-login-tab');
const authRegisterTab = document.getElementById('auth-register-tab');
const authPasswordToggle = document.getElementById('auth-password-toggle');
const authPasswordConfirmToggle = document.getElementById('auth-password-confirm-toggle');
const authGuestBtn = document.getElementById('auth-guest-btn');

const logoutBtn = document.getElementById('logout-btn');
const profileLogoutBtn = document.getElementById('profile-logout-btn');
const profileDeleteBtn = document.getElementById('profile-delete-btn');
const profileGrid = document.getElementById('profile-grid');
const leaderboardOwnRank = document.getElementById('leaderboard-own-rank');

function setAuthFeedback(message, isError = false) {
  if (!authFeedback) return;
  authFeedback.textContent = message;
  authFeedback.classList.toggle('error', Boolean(isError));
}

function updatePasswordToggleButton(button, isVisible) {
  if (!button) return;
  button.textContent = isVisible ? '🙈' : '👁️';
  button.setAttribute('aria-label', isVisible ? 'Скрий паролата' : 'Покажи паролата');
  button.setAttribute('title', isVisible ? 'Скрий паролата' : 'Покажи паролата');
  button.setAttribute('aria-pressed', String(isVisible));
}

function togglePasswordVisibility(inputId, buttonId) {
  const input = document.getElementById(inputId);
  const button = document.getElementById(buttonId);
  if (!input || !button) return;

  const isVisible = input.type === 'text';
  input.type = isVisible ? 'password' : 'text';
  updatePasswordToggleButton(button, !isVisible);
}

function setupPasswordToggle(inputId, buttonId) {
  const input = document.getElementById(inputId);
  const button = document.getElementById(buttonId);
  if (!input || !button) return;

  updatePasswordToggleButton(button, input.type === 'text');
  button.addEventListener('click', () => togglePasswordVisibility(inputId, buttonId));
}

function setAuthMode(mode) {
  authMode = mode;
  if (authSubmitBtn) {
    authSubmitBtn.textContent = mode === 'register' ? 'Създай акаунт' : 'Вход';
  }
  if (authConfirmWrap) {
    authConfirmWrap.classList.toggle('hidden', mode !== 'register');
  }
  if (authUsername) {
    authUsername.closest('label')?.classList.toggle('hidden', mode !== 'register');
    authUsername.required = mode === 'register';
  }
  if (authPasswordConfirm) {
    authPasswordConfirm.required = mode === 'register';
    if (mode !== 'register') {
      authPasswordConfirm.value = '';
    }
  }
  authLoginTab?.classList.toggle('active', mode === 'login');
  authRegisterTab?.classList.toggle('active', mode === 'register');
  setAuthFeedback('');
}

function createGuestProfile() {
  return {
    id: null,
    username: 'Гост',
    xp: 0,
    level: 1,
    totalPoints: 0,
    gamesPlayed: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    bestCombo: 0,
    achievements: [],
    lastPlayedAt: null,
  };
}

async function loadProfileForUser(user) {
  const fallbackName = user.user_metadata?.username || user.email?.split('@')[0] || 'Играч';
  const profile = await ensureProfile(user.id, fallbackName);
  activeProfile = profile;

  if (app) {
    app.setProfile(profile);
  }
  renderProfile(profile, profileGrid);
}

async function requestLeaderboard(limit) {
  if (!activeUser) {
    if (leaderboardOwnRank) {
      leaderboardOwnRank.textContent = 'Класацията е достъпна след вход с акаунт.';
    }
    return { entries: [], ownRank: null };
  }

  const entries = await getLeaderboard(limit);
  const ownRank = activeUser ? await getOwnRank(activeUser.id) : null;
  if (leaderboardOwnRank) {
    leaderboardOwnRank.textContent = ownRank ? `Твоята позиция: #${ownRank}` : 'Твоята позиция: още няма класиране';
  }
  return { entries, ownRank };
}

async function onGameFinished(payload) {
  if (!activeUser) return null;
  const updated = await saveGameResult(activeUser.id, payload);
  activeProfile = updated;
  renderProfile(updated, profileGrid);
  return updated;
}

function bindLeaderboardTabs() {
  const tabs = Array.from(document.querySelectorAll('.leaderboard-tabs button[data-board]'));
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((btn) => btn.classList.remove('active'));
      tab.classList.add('active');
      leaderboardLimit = tab.dataset.board === 'top50' ? 50 : 10;
      if (app) {
        void app.refreshLeaderboard(leaderboardLimit);
      }
    });
  });
}

async function bootstrapForUser(user) {
  isGuestMode = false;
  activeUser = user;
  await loadProfileForUser(user);

  if (!app) {
    app = new QuizApp({
      profile: activeProfile,
      onGameFinished,
      onLeaderboardRequested: requestLeaderboard,
    });
    window.quizApp = app;
  } else {
    app.setProfile(activeProfile);
  }

  authOverlay?.classList.add('hidden');
}

function bootstrapGuestMode() {
  isGuestMode = true;
  activeUser = null;
  activeProfile = createGuestProfile();

  if (!app) {
    app = new QuizApp({
      profile: activeProfile,
      onGameFinished,
      onLeaderboardRequested: requestLeaderboard,
    });
    window.quizApp = app;
  } else {
    app.setProfile(activeProfile);
  }

  renderProfile(activeProfile, profileGrid);
  authOverlay?.classList.add('hidden');
  setAuthFeedback('');
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const username = String(authUsername?.value || '').trim();
  const email = String(authEmail?.value || '').trim();
  const password = String(authPassword?.value || '');
  const passwordConfirm = String(authPasswordConfirm?.value || '');

  if (!email || !password || (authMode === 'register' && !username)) {
    setAuthFeedback('Попълни всички задължителни полета.', true);
    return;
  }

  if (authMode === 'register' && password !== passwordConfirm) {
    setAuthFeedback('Паролите не съвпадат.', true);
    return;
  }

  try {
    setAuthFeedback(authMode === 'register' ? 'Създаване на акаунт...' : 'Влизане...');
    if (authMode === 'register') {
      const signupData = await signUpWithCredentials(username, email, password);
      if (signupData.session) {
        setAuthFeedback('Акаунтът е създаден успешно.');
      } else {
        setAuthFeedback('Акаунтът е създаден. Потвърди email адреса си, после влез.');
        setAuthMode('login');
      }
    } else {
      await signInWithEmail(email, password);
      setAuthFeedback('Успешен вход.');
    }
  } catch (error) {
    setAuthFeedback(error.message || 'Възникна грешка.', true);
  }
}

async function handleLogout() {
  if (isGuestMode) {
    isGuestMode = false;
    authOverlay?.classList.remove('hidden');
    setAuthFeedback('Избери вход, регистрация или продължи като гост.');
    return;
  }

  try {
    await signOut();
    activeUser = null;
    activeProfile = null;
    authOverlay?.classList.remove('hidden');
    setAuthFeedback('Излезе успешно.');
  } catch {
    setAuthFeedback('Неуспешен изход.', true);
  }
}

async function handleDeleteAccount() {
  if (isGuestMode || !activeUser) {
    setAuthFeedback('Гост профилът не може да бъде изтрит.', true);
    return;
  }

  const confirmed = window.confirm('Сигурен ли си, че искаш да изтриеш акаунта си? Това действие е необратимо.');
  if (!confirmed) return;

  try {
    await deleteCurrentAccount();
    activeUser = null;
    activeProfile = null;
    authOverlay?.classList.remove('hidden');
    setAuthMode('login');
    setAuthFeedback('Акаунтът беше изтрит успешно.');
  } catch (error) {
    setAuthFeedback(error.message || 'Неуспешно изтриване на акаунта.', true);
  }
}

async function init() {
  setAuthMode('login');
  bindLeaderboardTabs();
  setupPasswordToggle('auth-password', 'auth-password-toggle');
  setupPasswordToggle('auth-password-confirm', 'auth-password-confirm-toggle');

  authForm?.addEventListener('submit', handleAuthSubmit);
  authLoginTab?.addEventListener('click', () => setAuthMode('login'));
  authRegisterTab?.addEventListener('click', () => setAuthMode('register'));
  authGuestBtn?.addEventListener('click', () => {
    bootstrapGuestMode();
  });

  logoutBtn?.addEventListener('click', handleLogout);
  profileLogoutBtn?.addEventListener('click', handleLogout);
  profileDeleteBtn?.addEventListener('click', handleDeleteAccount);

  try {
    onAuthChanged(async (user) => {
      if (!user) {
        if (isGuestMode) {
          authOverlay?.classList.add('hidden');
          return;
        }
        authOverlay?.classList.remove('hidden');
        return;
      }
      await bootstrapForUser(user);
    });
  } catch {
    setAuthFeedback('Входът не е наличен. Можеш да продължиш и без акаунт.');
  }

  try {
    const sessionUser = await getSessionUser();
    if (sessionUser) {
      await bootstrapForUser(sessionUser);
    } else {
      authOverlay?.classList.remove('hidden');
    }
  } catch {
    authOverlay?.classList.remove('hidden');
    setAuthFeedback('Входът не е наличен. Можеш да продължиш и без акаунт.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  init().catch(() => {
    setAuthFeedback('Неуспешна инициализация. Провери Supabase настройките.', true);
  });
});
