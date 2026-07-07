import { signInWithEmail, signOut, signUpWithCredentials, getSessionUser, onAuthChanged } from './auth.js';
import { ensureProfile, getLeaderboard, getOwnRank, saveGameResult } from './database.js';
import { QuizApp } from './game.js';
import { renderProfile } from './profile.js';

let app = null;
let activeUser = null;
let activeProfile = null;
let leaderboardLimit = 10;
let authMode = 'login';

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

const logoutBtn = document.getElementById('logout-btn');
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
        await signInWithEmail(email, password);
        setAuthFeedback('Акаунтът е създаден успешно.');
      }
    } else {
      await signInWithEmail(email, password);
      setAuthFeedback('Успешен вход.');
    }
  } catch (error) {
    setAuthFeedback(error.message || 'Възникна грешка.', true);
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

  logoutBtn?.addEventListener('click', async () => {
    try {
      await signOut();
      activeUser = null;
      activeProfile = null;
      authOverlay?.classList.remove('hidden');
      setAuthFeedback('Излезе успешно.');
    } catch {
      setAuthFeedback('Неуспешен изход.', true);
    }
  });

  onAuthChanged(async (user) => {
    if (!user) {
      authOverlay?.classList.remove('hidden');
      return;
    }
    await bootstrapForUser(user);
  });

  const sessionUser = await getSessionUser();
  if (sessionUser) {
    await bootstrapForUser(sessionUser);
  } else {
    authOverlay?.classList.remove('hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  init().catch(() => {
    setAuthFeedback('Неуспешна инициализация. Провери Supabase настройките.', true);
  });
});
