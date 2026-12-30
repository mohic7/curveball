import { useState } from 'react';
import Figure from '../components/Figure.jsx';
import ViewTabs from '../components/ViewTabs.jsx';
import { frqs, tips, tipSource } from '../data/frqs.js';
import { sectionById } from '../lib/course.js';
import { update, useStore } from '../lib/store.js';

export default function Write({ id }) {
  const f = frqs.find((x) => x.id === id) ?? frqs[0];
  return <Problem key={f.id} f={f} />;
}

function Problem({ f }) {
  const saved = useStore();
  const [open, setOpen] = useState(false);
  const mine = saved.written[f.id] ?? {};
  const text = mine.text ?? [];
  const points = mine.points ?? [];
  const total = f.parts.reduce((n, p) => n + p[1].length, 0);
  const save = (change) => update((s) => ({ written: { ...s.written, [f.id]: { text: [], points: [], ...s.written[f.id], ...change } } }));
  const write = (i, v) => {
    const t = [...text];
    t[i] = v;
    save({ text: Array.from(t, (x) => x ?? '') });
  };
  const toggle = (key) => save({ points: points.includes(key) ? points.filter((p) => p !== key) : [...points, key] });
  const go = (to) => {
    window.location.hash = `#/write/${to}`;
    window.scrollTo(0, 0);
  };
  const at = frqs.indexOf(f);

  return (
    <main className="wrap">
      <ViewTabs group="practice" here="write" />
      <div className="split-head">
        <div>
          <h1>{f.name}</h1>
          <p className="soft">
            {f.course}, Unit {f.unit}. {total} points.
          </p>
        </div>
        <label className="unit-pick">
          <span className="hide">Question</span>
          <select value={f.id} onChange={(e) => go(e.target.value)}>
            {['Micro', 'Macro'].map((c) => (
              <optgroup key={c} label={c}>
                {frqs
                  .filter((x) => x.course === c)
                  .map((x) => (
                    <option key={x.id} value={x.id}>
                      Unit {x.unit}: {x.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>
      <div className="write">
        <article>
          <p className="lead">{f.setup}</p>
          <ol className="parts">
            {f.parts.map(([ask, rubric], i) => (
              <li key={i}>
                <label htmlFor={`part-${i}`}>
                  {ask}{' '}
                  <span className="soft">
                    ({rubric.length} {rubric.length === 1 ? 'point' : 'points'})
                  </span>
                </label>
                <textarea
                  id={`part-${i}`}
                  rows={3}
                  value={text[i] ?? ''}
                  onChange={(e) => write(i, e.target.value)}
                  placeholder={/^(Draw|On your graph)/.test(ask) ? 'Draw it on paper. Note your labels here.' : 'Your answer…'}
                />
                {open && (
                  <fieldset>
                    <legend>Tick each point you earned</legend>
                    {rubric.map(([point, answer], j) => {
                      const key = `${i}.${j}`;
                      return (
                        <label className="tick" key={key}>
                          <input type="checkbox" checked={points.includes(key)} onChange={() => toggle(key)} />
                          <span>
                            <strong>{point}</strong>
                            {answer}
                          </span>
                        </label>
                      );
                    })}
                  </fieldset>
                )}
              </li>
            ))}
          </ol>
          {open &&
            f.figures.map((name) => (
              <div className="sample" key={name}>
                <Figure name={name} />
              </div>
            ))}
        </article>
        <aside>
          <button className="button wide" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Hide sample answers' : 'Show sample answers'}
          </button>
          {open && (
            <h2 aria-live="polite">
              {points.length} of {total} points
            </h2>
          )}
          <div className="pair">
            <button className="button quiet" disabled={at === 0} onClick={() => go(frqs[at - 1].id)}>
              Previous
            </button>
            <button className="button quiet" disabled={at === frqs.length - 1} onClick={() => go(frqs[at + 1].id)}>
              Next
            </button>
          </div>
          <h3>What it covers</h3>
          <ul className="plain">
            {f.topics.map((t) => (
              <li key={t}>
                <a href={`#/study/${t}`}>{sectionById[t].name}</a>
              </li>
            ))}
          </ul>
          <details className="tips">
            <summary>Where students lose points</summary>
            <ul>
              {tips[f.course].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p>
              From the College Board’s{' '}
              <a href={tipSource[f.course]} target="_blank" rel="noreferrer">
                2025 Chief Reader Report
              </a>
              , in our words.
            </p>
          </details>
        </aside>
      </div>
    </main>
  );
}
