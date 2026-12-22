// Interface translation (i18n).
//
// The English text itself is the lookup key, so English needs no catalog and any
// string a catalog lacks simply shows in English. To add a language: create
// js/locales/<code>.js (copy is.js) and register it in LANGUAGES below —
// tests/i18n.test.js then checks that its catalog is complete.
//
// Markup carries its key in `data-i18n` (element content) or `data-i18n-title`
// (tooltip), which is what lets the language be switched live. In index.html the
// attributes are left empty: the key is taken from the English markup on first use.
//
// Only the interface is translated. Nothing here may affect grooveData, URLs or
// MIDI; the only sheet-music text that is translated is the legend and the
// permutation section headings.

import { is } from './locales/is.js';

/** @type {Record<string, { name: string, strings: Record<string, string> }>} */
const LANGUAGES = {
  en: { name: 'English', strings: {} },
  is: { name: 'Íslenska', strings: is },
};

const DEFAULT_LANGUAGE = 'en';
const STORAGE_KEY = 'grooveScribeLanguage';

let currentLanguage = ''; // detected on first use, so importing this module touches no browser globals

function isSupported(code) {
  return Object.prototype.hasOwnProperty.call(LANGUAGES, code);
}

function storedLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage can be blocked, e.g. in a third-party iframe
  }
}

// ?lang=xx (this page load only), then the user's saved choice, then the browser's preference.
function detectLanguage() {
  const candidates = [
    new URLSearchParams(window.location.search).get('lang'),
    storedLanguage(),
    ...(navigator.languages || []),
  ];
  for (const candidate of candidates) {
    const code = (candidate || '').toLowerCase().split('-')[0];
    if (isSupported(code)) return code;
  }
  return DEFAULT_LANGUAGE;
}

function escapeAttribute(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

export function getLanguage() {
  if (!currentLanguage) currentLanguage = detectLanguage();
  return currentLanguage;
}

/** @returns {{ code: string, name: string }[]} */
export function getAvailableLanguages() {
  return Object.entries(LANGUAGES).map(([code, { name }]) => ({ code, name }));
}

// Switch language, remember the choice, and re-translate the current page.
export function setLanguage(code) {
  if (!isSupported(code)) return;
  currentLanguage = code;
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* the choice just won't outlive this page */
  }
  translatePage();
}

/**
 * Translate a string. `{name}` placeholders are filled in from `params`.
 * @param {string} key the English text
 * @param {Record<string, string | number>} [params]
 */
export function t(key, params = {}) {
  const { strings } = LANGUAGES[getLanguage()];
  const text = Object.prototype.hasOwnProperty.call(strings, key) ? strings[key] : key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? '' + params[name] : match));
}

// For HTML string builders: attributes that keep the generated element translatable.
export function i18nAttr(key) {
  return 'data-i18n="' + escapeAttribute(key) + '"';
}
export function i18nTitleAttr(key) {
  return 'title="' + escapeAttribute(t(key)) + '" data-i18n-title="' + escapeAttribute(key) + '"';
}

// Give an existing element new translatable content.
export function setTranslatedContent(element, key) {
  element.setAttribute('data-i18n', key);
  element.innerHTML = t(key);
}

// Translate every marked element in the document.
export function translatePage() {
  document.documentElement.lang = getLanguage();

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n') || element.innerHTML.trim().replace(/\s+/g, ' ');
    setTranslatedContent(element, key);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    const key = element.getAttribute('data-i18n-title') || element.getAttribute('title');
    element.setAttribute('data-i18n-title', key);
    element.setAttribute('title', t(key));
  });
}
