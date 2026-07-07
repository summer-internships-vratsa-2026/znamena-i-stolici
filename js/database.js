import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = window.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || '';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  // eslint-disable-next-line no-console
  console.warn('Supabase config is missing. Set window.SUPABASE_URL and window.SUPABASE_ANON_KEY before loading ui.js');
}

export const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  })
  : null;

function requireSupabase() {
  if (!supabase) {
    throw new Error('Липсва Supabase конфигурация. Попълни js/config.js.');
  }
  return supabase;
}

export async function getProfileByUsername(username) {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .select('*')
    .eq('username', username)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getProfileByUserId(userId) {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export function computeLevel(xp) {
  const value = Number(xp) || 0;
  return Math.max(1, Math.floor(value / 500) + 1);
}

export async function ensureProfile(userId, username) {
  const client = requireSupabase();
  const existing = await getProfileByUserId(userId);
  if (existing) return existing;

  const base = {
    id: userId,
    username,
    createdAt: new Date().toISOString(),
    xp: 0,
    level: 1,
    totalPoints: 0,
    gamesPlayed: 0,
    correctAnswers: 0,
    bestCombo: 0,
    achievements: [],
    wrongAnswers: 0,
    lastPlayedAt: null,
  };

  const { data, error } = await client.from('profiles').insert(base).select().single();
  if (error) throw error;
  return data;
}

export async function saveGameResult(userId, result) {
  const client = requireSupabase();
  const now = new Date().toISOString();

  const { error: resultError } = await client.from('game_results').insert({
    user_id: userId,
    mode: result.mode,
    points: result.points,
    xp: result.xp,
    correct_answers: result.correctAnswers,
    wrong_answers: result.wrongAnswers,
    best_combo: result.bestCombo,
    created_at: now,
  });
  if (resultError) throw resultError;

  const profile = await getProfileByUserId(userId);
  if (!profile) throw new Error('Missing profile record');

  const patch = {
    xp: (Number(profile.xp) || 0) + (Number(result.xp) || 0),
    totalPoints: (Number(profile.totalPoints) || 0) + (Number(result.points) || 0),
    gamesPlayed: (Number(profile.gamesPlayed) || 0) + 1,
    correctAnswers: (Number(profile.correctAnswers) || 0) + (Number(result.correctAnswers) || 0),
    wrongAnswers: (Number(profile.wrongAnswers) || 0) + (Number(result.wrongAnswers) || 0),
    bestCombo: Math.max(Number(profile.bestCombo) || 0, Number(result.bestCombo) || 0),
    lastPlayedAt: now,
  };
  patch.level = computeLevel(patch.xp);

  const { data, error } = await client
    .from('profiles')
    .update(patch)
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;

  return data;
}

export async function getLeaderboard(limit = 10) {
  const client = requireSupabase();
  const safeLimit = Math.max(1, Math.min(50, Number(limit) || 10));
  const { data, error } = await client
    .from('profiles')
    .select('id, username, totalPoints, correctAnswers, bestCombo, level, xp')
    .order('totalPoints', { ascending: false })
    .order('correctAnswers', { ascending: false })
    .order('bestCombo', { ascending: false })
    .limit(safeLimit);
  if (error) throw error;
  return data || [];
}

export async function getOwnRank(userId) {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .select('id, username, totalPoints, correctAnswers, bestCombo')
    .order('totalPoints', { ascending: false })
    .order('correctAnswers', { ascending: false })
    .order('bestCombo', { ascending: false });
  if (error) throw error;
  const list = data || [];
  const index = list.findIndex((entry) => entry.id === userId);
  return index >= 0 ? index + 1 : null;
}
