// Everything a student saves lives in their own browser, under one key.
import { useSyncExternalStore } from 'react';

const KEY = 'curveball.v1';
const empty = {
  notes: {}, // section id -> text
  done: [], // section ids marked as understood
  seen: {}, // section id -> { n: times opened, t: last opened }
  pins: [], // section ids pinned in the spiral
  ideas: [], // { id, name, of } branches in the cosmos
  graphNotes: [], // { id, text, dem, sup, tax } from the coffee graph
  freeNotes: [], // { id, title, body }
  myCards: [], // { id, q, a }
  cards: {}, // card id -> { box, due }
  mistakes: {}, // key -> { name, href, n }
  quiz: {}, // question key -> true or false, from the latest try
  written: {}, // free-response id -> { text: [], points: [] }
  exam: { Micro: '2027-05-04', Macro: '2027-05-07' },
  last: 'micro-2.1',
};

// Keeps saved data usable even if a file was edited by hand or comes from an older version.
const tidy = (raw) => {
  const out = { ...empty };
  for (const key of Object.keys(empty)) {
    const v = raw?.[key];
    if (v !== undefined && v !== null && typeof v === typeof empty[key] && Array.isArray(v) === Array.isArray(empty[key])) out[key] = v;
  }
  out.exam = { Micro: out.exam.Micro || empty.exam.Micro, Macro: out.exam.Macro || empty.exam.Macro };
  return out;
};

const read = () => {
  try {
    return tidy(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return { ...empty };
  }
};

let state = read();
let saves = true;
const listeners = new Set();

export const getState = () => state;
export const canSave = () => saves;

export function update(change) {
  state = { ...state, ...(typeof change === 'function' ? change(state) : change) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    saves = true;
  } catch {
    saves = false;
  }
  listeners.forEach((l) => l());
}

export const replaceAll = (raw) => update(tidy(raw));
export const clearAll = () => update({ ...empty });

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const useStore = () => useSyncExternalStore(subscribe, getState);

// Two tabs open at once stay in step.
window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    state = read();
    listeners.forEach((l) => l());
  }
});

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const recordMistake = (key, name, href) =>
  update((s) => ({ mistakes: { ...s.mistakes, [key]: { name, href, n: (s.mistakes[key]?.n ?? 0) + 1 } } }));
export const clearMistake = (key) =>
  update((s) => {
    const { [key]: _gone, ...rest } = s.mistakes;
    return { mistakes: rest };
  });

// Spaced repetition: each "Got it" moves a card to a longer wait.
const WAIT = [0, 1, 3, 7, 16, 35];
const DAY = 864e5;
export const isDue = (id) => (state.cards[id]?.due ?? 0) <= Date.now();
export function gradeCard(id, knewIt) {
  const box = knewIt ? Math.min(WAIT.length - 1, (state.cards[id]?.box ?? 0) + 1) : 0;
  update((s) => ({ cards: { ...s.cards, [id]: { box, due: Date.now() + WAIT[box] * DAY } } }));
}
