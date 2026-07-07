export const UI_STORAGE_KEYS = {
  theme: 'znamenata-theme',
  sound: 'znamenata-sound',
};

export function getTheme() {
  return localStorage.getItem(UI_STORAGE_KEYS.theme) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(UI_STORAGE_KEYS.theme, theme);
}

export function getSoundEnabled() {
  return localStorage.getItem(UI_STORAGE_KEYS.sound) !== 'false';
}

export function setSoundEnabled(enabled) {
  localStorage.setItem(UI_STORAGE_KEYS.sound, String(Boolean(enabled)));
}
