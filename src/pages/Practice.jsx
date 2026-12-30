import { useMemo, useState } from 'react';
import { Question, questionsFor } from '../components/Quiz.jsx';
import ViewTabs from '../components/ViewTabs.jsx';
import { sectionById, sections, unitById, unitsOf } from '../lib/course.js';
import { getState, useStore } from '../lib/store.js';

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Five questions: missed ones first, then topics already opened, then anything.
const quickFive = () => {
  const s = getState();
  const all = shuffle(sections.flatMap((x) => questionsFor(x.id)));
  const rank = (q) => (s.quiz[q.key] === false ? 0 : s.quiz[q.key] ? 3 : s.seen[q.id] ? 1 : 2);
  return shuffle(all.sort((a, b) => rank(a) - rank(b)).slice(0, 5));
};

export default function Questions({ id }) {
  const saved = useStore();
  const [round, setRound] = useState(0);
  const here = id === 'five' || unitById[id] || sectionById[id] ? id : sectionById[saved.last]?.unitId ?? 'micro-2';
  const five = here === 'five';
  const course = five ? null : (unitById[here] ?? sectionById[here]).course;
  const set = useMemo(
    () => (five ? quickFive() : unitById[here] ? shuffle(unitById[here].sections.flatMap((s) => questionsFor(s.id))) : questionsFor(here)),
    [here, round, five],
  );
  const go = (to) => {
    window.location.hash = `#/practice/${to}`;
  };

  return (
    <main className="wrap">
      <ViewTabs group="practice" here="practice" />
      <div className="split-head">
        <div>
          <h1>{five ? 'Quick five' : (unitById[here] ?? sectionById[here]).name}</h1>
          <p className="soft">
            {five ? 'Questions you missed come first, then topics you have opened.' : 'Pick an answer to see why it is right or wrong.'}
          </p>
        </div>
        <div className="row">
          <div role="group" aria-label="Course" className="switch">
            {['Micro', 'Macro'].map((c) => (
              <button key={c} aria-pressed={course === c} onClick={() => course !== c && go(unitsOf(c)[0].id)}>
                {c}
              </button>
            ))}
          </div>
          <label className="unit-pick">
            <span className="hide">Topic</span>
            <select value={five ? '' : here} onChange={(e) => go(e.target.value)}>
              {five && <option value="">Choose a topic</option>}
              {unitsOf(course ?? 'Micro').map((u) => (
                <optgroup key={u.id} label={`Unit ${u.n}: ${u.name}`}>
                  <option value={u.id}>All of Unit {u.n}</option>
                  {u.sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.n} {s.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {!five && (
            <button className="button quiet" onClick={() => go('five')}>
              Quick five
            </button>
          )}
        </div>
      </div>
      <Run key={`${here}-${round}`} set={set} again={() => setRound(round + 1)} here={here} />
    </main>
  );
}

function Run({ set, again, here }) {
  const [at, setAt] = useState(0);
  const [score, setScore] = useState([]);
  const q = set[at];
  if (!q) {
    const got = score.filter((s) => s.ok).length;
    const missed = [...new Set(score.filter((s) => !s.ok).map((s) => s.id))];
    return (
      <section className="run" aria-live="polite">
        <h2>
          {got} of {set.length} right
        </h2>
        {missed.length > 0 ? (
          <>
            <p>Worth another look:</p>
            <ul className="plain">
              {missed.map((id) => (
                <li key={id}>
                  <a href={`#/study/${id}`}>{sectionById[id].name}</a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>Every one. Try a written answer next.</p>
        )}
        <div className="row ends">
          <button className="button" onClick={again}>
            {here === 'five' ? 'Five more' : 'Go again'}
          </button>
          <a className="button quiet" href="#/write">
            Written answers
          </a>
        </div>
      </section>
    );
  }
  const answered = score.length > at;
  return (
    <section className="run">
      <p className="soft">
        Question {at + 1} of {set.length}: {sectionById[q.id].name}
      </p>
      <Question key={q.key} q={q} onAnswer={(ok) => setScore([...score, { ok, id: q.id }])} />
      {answered && (
        <div className="row">
          <button className="button" onClick={() => setAt(at + 1)}>
            {at === set.length - 1 ? 'See my score' : 'Next question'}
          </button>
          <a className="link" href={`#/study/${q.id}`}>
            Read the notes
          </a>
        </div>
      )}
    </section>
  );
}
