import { useEffect, useState } from 'react';
import Figure from '../components/Figure.jsx';
import { Question, questionsFor } from '../components/Quiz.jsx';
import { exams } from '../data/exams.js';
import { extras } from '../data/extras.js';
import { frqs } from '../data/frqs.js';
import { graphsFor, playFor, sectionById, sections, unitById, unitsOf } from '../lib/course.js';
import { newId, update, useStore } from '../lib/store.js';

const parts = ['Remember', 'Picture it', 'Common mistake', 'Check yourself'];

export default function Study({ id }) {
  const saved = useStore();
  const c = sectionById[id] ?? sectionById[saved.last] ?? sections[0];
  const unit = unitById[c.unitId];
  const [part, setPart] = useState(0);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(null);
  const [mine, setMine] = useState(false);
  const [made, setMade] = useState('');
  const at = sections.indexOf(c);
  const done = saved.done.includes(c.id);
  const note = saved.notes[c.id] ?? '';
  const play = playFor(c.id);
  const [like, example, line] = extras[c.id];
  // The section's own figure first, then every other graph that helps.
  const graphs = graphsFor(c.id);
  const names = [c.figure, ...graphs.map((g) => g.key).filter((k) => k !== c.figure)];
  const figure = names.includes(shown) ? shown : c.figure;
  const info = graphs.find((g) => g.key === figure);
  const written = frqs.find((f) => f.topics.includes(c.id));
  const real = exams.some((e) => e.topics.includes(c.id));
  const doneHere = unit.sections.filter((s) => saved.done.includes(s.id)).length;
  const sheet = unit.sections.filter((s) => (saved.notes[s.id] ?? '').trim());

  useEffect(() => {
    setPart(0);
    setOpen(false);
    setShown(null);
    setMade('');
    update((s) => ({ last: c.id, seen: { ...s.seen, [c.id]: { n: (s.seen[c.id]?.n ?? 0) + 1, t: Date.now() } } }));
  }, [c.id]);

  const go = (to) => {
    window.location.hash = `#/study/${to}`;
  };
  const step = (to) => {
    go(to);
    window.scrollTo(0, 0);
  };
  const setNote = (text) => update((s) => ({ notes: { ...s.notes, [c.id]: text } }));
  const makeCard = () => {
    if (!note.trim()) return setMade('Write a note first.');
    update((s) => ({ myCards: [...s.myCards, { id: newId(), q: `Explain: ${c.name}`, a: note.trim() }] }));
    setMade('Added to your review.');
  };

  return (
    <main className="wrap">
      <div className="split-head">
        <div>
          <div className="row">
            <div role="group" aria-label="Course" className="switch">
              {['Micro', 'Macro'].map((name) => (
                <button
                  key={name}
                  aria-pressed={c.course === name}
                  onClick={() => c.course !== name && go(unitsOf(name)[0].sections[0].id)}
                >
                  {name}
                </button>
              ))}
            </div>
            <label className="unit-pick">
              <span className="hide">Unit</span>
              <select value={unit.id} onChange={(e) => go(unitById[e.target.value].sections[0].id)}>
                {unitsOf(c.course).map((u) => (
                  <option key={u.id} value={u.id}>
                    Unit {u.n}: {u.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <h1>{unit.name}</h1>
          <p className="soft">{unit.weight} of the multiple-choice section</p>
        </div>
        <div role="group" aria-label="View" className="tabs no-print">
          <button className="tab" aria-pressed={!mine} onClick={() => setMine(false)}>
            Read
          </button>
          <button className="tab" aria-pressed={mine} onClick={() => setMine(true)}>
            My notes only
          </button>
        </div>
      </div>

      <div className="study">
        <nav aria-label="Sections" className="no-print">
          <div className="meter">
            <div>
              <i style={{ transform: `scaleX(${doneHere / unit.sections.length})` }} />
            </div>
            <span>
              {doneHere} of {unit.sections.length}
            </span>
          </div>
          <ol className="outline">
            {unit.sections.map((s) => {
              const ok = saved.done.includes(s.id);
              return (
                <li key={s.id}>
                  <a href={`#/study/${s.id}`} onClick={() => setMine(false)} aria-current={s === c && !mine ? 'page' : undefined}>
                    <b>{s.n}</b>
                    <span>{s.name}</span>
                    <svg role="img" aria-label={ok ? 'Understood' : 'Not finished'} width="20" height="20" viewBox="0 0 20 20">
                      <circle cx="10" cy="10" r="8.5" fill={ok ? '#a9b5ff' : 'none'} stroke="#a9b5ff" strokeWidth="2" />
                      {ok && (
                        <path
                          d="M6 10.3L8.9 13L14 7.3"
                          fill="none"
                          stroke="#0c0d16"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        {mine ? (
          <article className="sheet">
            <h2>Your Unit {unit.n} study sheet</h2>
            {sheet.length ? (
              <button className="button quiet no-print" onClick={() => window.print()}>
                Print or save as PDF
              </button>
            ) : (
              <p className="soft">Nothing here yet. Open a section and write a note beside it.</p>
            )}
            {sheet.map((s) => (
              <section key={s.id}>
                <h3>
                  <a href={`#/study/${s.id}`} onClick={() => setMine(false)}>
                    {s.n} {s.name}
                  </a>
                </h3>
                <p>{saved.notes[s.id]}</p>
              </section>
            ))}
          </article>
        ) : (
          <>
            <article className="lesson" key={c.id}>
              <h2>{c.name}</h2>
              <p className="lead">{c.idea}</p>
              <Figure name={figure} />
              {names.length > 1 && (
                <label className="more-graphs">
                  Graph
                  <select value={figure} onChange={(e) => setShown(e.target.value)}>
                    {names.map((k) => (
                      <option key={k} value={k}>
                        {graphs.find((g) => g.key === k)?.name ?? 'Summary'}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {info && (
                <p className="see">
                  {info.see} <a href={`#/graph-library/${info.key}`}>Draw it step by step</a>
                </p>
              )}
              {play && (
                <p className="play">
                  <a href={play.href}>{play.text}</a>
                </p>
              )}
              <div role="group" aria-label="Study this section" className="underline-tabs">
                {parts.map((name, i) => (
                  <button key={name} aria-pressed={part === i} onClick={() => setPart(i)}>
                    {name}
                  </button>
                ))}
              </div>
              <div className="part">
                {part === 0 && (
                  <ul>
                    {c.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {part === 1 && (
                  <>
                    <h3>Think of it like this</h3>
                    <p>{like}</p>
                    <h3>For example</h3>
                    <p>{example}</p>
                    <p className="hook">{line}</p>
                  </>
                )}
                {part === 2 && <p>{c.slip}</p>}
                {part === 3 && (
                  <>
                    <p>{c.ask}</p>
                    <button className="button quiet" aria-expanded={open} onClick={() => setOpen(!open)}>
                      {open ? 'Hide the answer' : 'Show the answer'}
                    </button>
                    {open && <p className="answer">{c.answer}</p>}
                    {questionsFor(c.id).map((q) => (
                      <Question key={q.key} q={q} />
                    ))}
                    <p className="row">
                      {written && <a href={`#/write/${written.id}`}>Try a written question</a>}
                      {real && <a href={`#/exams/${c.id}`}>See real exam questions on this</a>}
                    </p>
                  </>
                )}
              </div>
            </article>
            <aside aria-label="Your notes">
              <div className="note">
                <label htmlFor="mine">Your notes on {c.n}</label>
                <textarea
                  id="mine"
                  rows={9}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Say it in your own words…"
                />
                <div className="row">
                  <button className="link" onClick={makeCard}>
                    Make a flashcard
                  </button>
                  <span aria-live="polite">{made || (note ? 'Saved' : '')}</span>
                </div>
              </div>
              <button
                className="button wide"
                aria-pressed={done}
                onClick={() => update((s) => ({ done: done ? s.done.filter((x) => x !== c.id) : [...s.done, c.id] }))}
              >
                {done ? 'Mark as not finished' : 'I understand this'}
              </button>
              <div className="pair">
                <button className="button quiet" disabled={at === 0} onClick={() => step(sections[at - 1].id)}>
                  Previous
                </button>
                <button className="button quiet" disabled={at === sections.length - 1} onClick={() => step(sections[at + 1].id)}>
                  Next
                </button>
              </div>
            </aside>
          </>
        )}
      </div>
    </main>
  );
}
