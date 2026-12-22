import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { is } from '../js/locales/is.js';
import { buildPermutationOptionsHTML } from '../js/viewHtml.js';
import { grooves } from '../js/grooves.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const CATALOGS = { is };

// The language is detected at import time, so each case loads a fresh module.
async function loadI18n({ search = '', stored = null, languages = ['en-US'] } = {}) {
  window.history.replaceState({}, '', '/' + search);
  window.localStorage.clear();
  if (stored) window.localStorage.setItem('grooveScribeLanguage', stored);
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages);
  vi.resetModules();
  return import('../js/i18n.js');
}

beforeEach(() => {
  document.body.innerHTML = '';
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
  window.history.replaceState({}, '', '/');
});

// --- every translatable string in the app ----------------------------------

const normalize = (text) => text.trim().replace(/\s+/g, ' ');

function keysFromMarkup(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return [
    ...[...doc.querySelectorAll('[data-i18n]')].map(
      (el) => el.getAttribute('data-i18n') || normalize(el.innerHTML)
    ),
    ...[...doc.querySelectorAll('[data-i18n-title]')].map(
      (el) => el.getAttribute('data-i18n-title') || el.getAttribute('title')
    ),
  ];
}

// String literals (possibly concatenated with +) passed to the i18n functions.
function keysFromSource(source) {
  const literal = /'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"/.source;
  const call = new RegExp(
    `\\b(?:t|i18nAttr|i18nTitleAttr)\\(\\s*((?:${literal})(?:\\s*\\+\\s*(?:${literal}))*)`,
    'g'
  );
  return [...source.matchAll(call)].map((match) =>
    match[1]
      .match(new RegExp(literal, 'g'))
      .map((part) => part.slice(1, -1).replace(/\\n/g, '\n').replace(/\\(.)/g, '$1'))
      .join('')
  );
}

const usedKeys = new Set([
  ...keysFromMarkup(read('index.html')),
  ...keysFromMarkup(grooves.getGroovesAsHTML()),
  ...keysFromMarkup(
    buildPermutationOptionsHTML('kick_16ths', false) +
      buildPermutationOptionsHTML('snare_16ths', false)
  ),
  ...fs
    .readdirSync(path.join(root, 'js'))
    .filter(
      (file) => file.endsWith('.js') && file !== 'i18n.js' && !/pablo|share|abc2svg/.test(file)
    )
    .flatMap((file) => keysFromSource(read('js/' + file))),
  'Switch to VIEW mode', // passed via setTranslatedContent
]);
// The beat names (1 e & a) are notation, not words.
['1', 'e', '&', 'a'].forEach((beat) => usedKeys.delete(beat));

describe.each(Object.entries(CATALOGS))('%s catalog', (_code, catalog) => {
  it('translates every string in the app', () => {
    expect(usedKeys.size).toBeGreaterThan(150);
    expect([...usedKeys].filter((key) => !(key in catalog))).toEqual([]);
  });

  it('has no stale entries', () => {
    expect(Object.keys(catalog).filter((key) => !usedKeys.has(key))).toEqual([]);
  });

  it('keeps the placeholders and markup of the English text', () => {
    const tokens = (text) => (text.match(/\{\w+\}|<\/?\w+>/g) || []).sort();
    for (const [key, text] of Object.entries(catalog)) {
      // Emphasis may be dropped, but whatever is there must be balanced and known.
      expect(tokens(text).filter((token) => token.startsWith('{'))).toEqual(
        tokens(key).filter((token) => token.startsWith('{'))
      );
      const count = (tag) => text.split(tag).length;
      expect(count('<b>'), text).toBe(count('</b>'));
    }
  });

  it('points at localized pages that exist', () => {
    for (const page of ['./gscribe_help.html', './gscribe_about.html']) {
      expect(fs.existsSync(path.join(root, catalog[page]))).toBe(true);
    }
  });
});

// --- behaviour -------------------------------------------------------------

describe('language detection', () => {
  it.each([
    ['defaults to English', {}, 'en'],
    ['uses the browser preference', { languages: ['is-IS', 'en'] }, 'is'],
    ['skips unsupported browser languages', { languages: ['fo', 'is', 'en'] }, 'is'],
    ['falls back to English when nothing matches', { languages: ['fo'] }, 'en'],
    ['prefers the saved choice over the browser', { stored: 'en', languages: ['is'] }, 'en'],
    ['prefers ?lang= over everything', { search: '?lang=is', stored: 'en' }, 'is'],
    ['ignores an unknown ?lang=', { search: '?lang=constructor' }, 'en'],
  ])('%s', async (_name, options, expected) => {
    const i18n = await loadI18n(options);
    expect(i18n.getLanguage()).toBe(expected);
  });
});

describe('t', () => {
  it('returns the English key unchanged in English', async () => {
    const { t } = await loadI18n();
    expect(t('Snare')).toBe('Snare');
  });

  it('falls back to English for a string the catalog lacks', async () => {
    const { t } = await loadI18n({ stored: 'is' });
    expect(t('Snare')).toBe('Snerill');
    expect(t('not in the catalog')).toBe('not in the catalog');
    expect(t('toString')).toBe('toString');
  });

  it('fills placeholders without re-expanding user text', async () => {
    const { t } = await loadI18n({ stored: 'is' });
    expect(t('{title} by {author}', { title: '{author}', author: 'Jón' })).toBe(
      '{author} eftir Jón'
    );
  });
});

describe('setLanguage', () => {
  it('translates the page both ways and remembers the choice', async () => {
    const { setLanguage, translatePage } = await loadI18n();
    document.body.innerHTML =
      '<b id="a" data-i18n>Snare</b><i id="b" title="Add measure" data-i18n-title></i>';
    const a = document.getElementById('a');
    const b = document.getElementById('b');

    translatePage();
    expect(a.innerHTML).toBe('Snare');

    setLanguage('is');
    expect(a.innerHTML).toBe('Snerill');
    expect(b.title).toBe('Bæta við takti');
    expect(document.documentElement.lang).toBe('is');
    expect(window.localStorage.getItem('grooveScribeLanguage')).toBe('is');

    setLanguage('en');
    expect(a.innerHTML).toBe('Snare');
    expect(b.title).toBe('Add measure');
  });

  it('ignores unsupported languages', async () => {
    const { setLanguage, getLanguage } = await loadI18n();
    setLanguage('xx');
    expect(getLanguage()).toBe('en');
  });
});
