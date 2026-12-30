import { useState } from 'react';
import { questions } from '../data/questions.js';
import { sectionById } from '../lib/course.js';
import { clearMistake, recordMistake, update } from '../lib/store.js';

// The right answer is stored first, so put the choices in a fixed but mixed order.
const mix = (key, list) => {
  let h = 7;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list
    .map((x, i) => [x, Math.imul((h ^ ((i + 1) * 2654435761)) >>> 0, 48271) >>> 0])
    .sort((a, b) => a[1] - b[1])
    .map(([x]) => x);
};

export const questionsFor = (id) =>
  (questions[id] ?? []).map(([ask, right, wrong, why], i) => {
    const key = `${id}:${i}`;
    return { key, id, ask, right, why, choices: mix(key + ask, [right, ...wrong]) };
  });

export function Question({ q, onAnswer }) {
  const [picked, setPicked] = useState(null);
  const pick = (choice) => {
    if (picked !== null) return;
    const ok = choice === q.right;
    setPicked(choice);
    update((s) => ({ quiz: { ...s.quiz, [q.key]: ok } }));
    if (ok) clearMistake(`q:${q.key}`);
    else recordMistake(`q:${q.key}`, `Question on ${sectionById[q.id].name.toLowerCase()}`, `#/practice/${q.id}`);
    onAnswer?.(ok);
  };
  return (
    <div className="question">
      <p className="ask">{q.ask}</p>
      <ul>
        {q.choices.map((c, i) => {
          const right = picked !== null && c === q.right;
          const wrong = picked === c && c !== q.right;
          return (
            <li key={c}>
              <button className={right ? 'choice right' : wrong ? 'choice wrong' : 'choice'} aria-disabled={picked !== null} onClick={() => pick(c)}>
                <b aria-hidden="true">{'ABCD'[i]}</b>
                <span>{c}</span>
                {right && <em>Right answer</em>}
                {wrong && <em>Your answer</em>}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {picked !== null && (
          <p className="why">
            <strong>{picked === q.right ? 'Yes. ' : 'Not this time. '}</strong>
            {q.why}
          </p>
        )}
      </div>
    </div>
  );
}
