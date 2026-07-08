import { supabase, getProfileByUsername, ensureProfile } from './database.js';

function requireAuthClient() {
  if (!supabase) {
    throw new Error('Липсва Supabase конфигурация. Попълни js/config.js.');
  }
  return supabase;
}

export async function signUpWithUsername(username, password) {
  throw new Error('Остарял метод. Използвай регистрация с email.');
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function mapAuthError(error) {
  const message = String(error?.message || '');

  if (message.toLowerCase().includes('email address is invalid')) {
    return 'Невалиден email адрес.';
  }
  if (message.toLowerCase().includes('invalid email')) {
    return 'Невалиден email адрес.';
  }
  if (message.toLowerCase().includes('password should be at least')) {
    return 'Паролата трябва да е поне 6 символа.';
  }
  if (message.toLowerCase().includes('user already registered')) {
    return 'Вече съществува акаунт с този email.';
  }
  if (message.toLowerCase().includes('already been registered')) {
    return 'Вече съществува акаунт с този email.';
  }
  if (message.toLowerCase().includes('email rate limit exceeded')) {
    return 'Прекалено много регистрационни имейли за кратко време. Изчакай малко и опитай отново.';
  }
  if (message.toLowerCase().includes('email not confirmed')) {
    return 'Потвърди email адреса си и опитай отново.';
  }
  if (message.toLowerCase().includes('invalid login credentials')) {
    return 'Невалиден email или парола.';
  }

  return message || 'Възникна грешка при удостоверяването.';
}

export async function signUpWithCredentials(username, email, password) {
  const normalized = String(username || '').trim();
  const normalizedEmail = normalizeEmail(email);
  if (normalized.length < 3) {
    throw new Error('Потребителското име трябва да е поне 3 символа.');
  }
  if (!normalizedEmail) {
    throw new Error('Въведи email адрес.');
  }
  if (!isValidEmail(normalizedEmail)) {
    throw new Error('Невалиден email адрес.');
  }
  if (String(password || '').length < 6) {
    throw new Error('Паролата трябва да е поне 6 символа.');
  }

  const existing = await getProfileByUsername(normalized);
  if (existing) {
    throw new Error('Това потребителско име вече е заето.');
  }

  const client = requireAuthClient();
  const { data, error } = await client.auth.signUp({
    email: normalizedEmail,
    password,
    options: {
      data: { username: normalized },
    },
  });
  if (error) throw new Error(mapAuthError(error));

  const user = data.user;
  if (!user) {
    throw new Error('Неуспешна регистрация. Опитай отново.');
  }

  // RLS policy on profiles requires auth.uid() = id.
  // If email confirmation is enabled, signUp may return no session,
  // so profile insert must wait until first authenticated sign-in.
  if (data.session?.user?.id === user.id) {
    await ensureProfile(user.id, normalized);
  }

  return {
    ...data,
    needsEmailConfirmation: !data.session,
  };
}

export async function signInWithEmail(email, password) {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    throw new Error('Въведи email адрес.');
  }
  if (!isValidEmail(normalizedEmail)) {
    throw new Error('Невалиден email адрес.');
  }
  const client = requireAuthClient();
  const { data, error } = await client.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  });
  if (error) throw new Error(mapAuthError(error));

  if (!data.user) {
    throw new Error('Невалиден email или парола.');
  }

  const username = data.user.user_metadata?.username || data.user.email?.split('@')[0] || 'Играч';
  await ensureProfile(data.user.id, username);
  return data.user;
}

export async function signOut() {
  const client = requireAuthClient();
  const { error } = await client.auth.signOut();
  if (error) throw error;
}

export async function deleteCurrentAccount() {
  const client = requireAuthClient();
  const { error } = await client.rpc('delete_my_account');
  if (error) {
    throw new Error('Неуспешно изтриване на акаунта.');
  }
}

export async function getSessionUser() {
  const client = requireAuthClient();
  const { data, error } = await client.auth.getSession();
  if (error) throw error;
  return data.session?.user || null;
}

export function onAuthChanged(callback) {
  const client = requireAuthClient();
  const { data } = client.auth.onAuthStateChange((_event, session) => {
    callback(session?.user || null);
  });
  return () => data.subscription.unsubscribe();
}
