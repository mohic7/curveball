import ViewTabs from '../components/ViewTabs.jsx';
import { examPage, exams } from '../data/exams.js';
import { sectionById, unitsOf } from '../lib/course.js';

const covered = new Set(exams.flatMap((e) => e.topics));

export default function Exams({ id }) {
  const topic = sectionById[id];
  const course = topic?.course ?? (id === 'macro' ? 'Macro' : 'Micro');
  const list = exams.filter((e) => e.course === course && (!topic || e.topics.includes(topic.id)));
  const go = (to) => {
    window.location.hash = `#/exams/${to}`;
  };
  return (
    <main className="wrap">
      <ViewTabs group="practice" here="exams" />
      <div className="split-head">
        <div>
          <h1>Real exam questions</h1>
          <p className="soft">These open on the College Board’s site, with its scoring guides and real student answers.</p>
        </div>
        <div className="row">
          <div role="group" aria-label="Course" className="switch">
            {['Micro', 'Macro'].map((c) => (
              <button key={c} aria-pressed={course === c} onClick={() => go(c.toLowerCase())}>
                {c}
              </button>
            ))}
          </div>
          <label className="unit-pick">
            <span className="hide">Topic</span>
            <select value={topic?.id ?? ''} onChange={(e) => go(e.target.value || course.toLowerCase())}>
              <option value="">All topics</option>
              {topic && !covered.has(topic.id) && <option value={topic.id}>{topic.n} {topic.name}</option>}
              {unitsOf(course).map((u) => {
                const has = u.sections.filter((s) => covered.has(s.id));
                return (
                  has.length > 0 && (
                    <optgroup key={u.id} label={`Unit ${u.n}: ${u.name}`}>
                      {has.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.n} {s.name}
                        </option>
                      ))}
                    </optgroup>
                  )
                );
              })}
            </select>
          </label>
        </div>
      </div>
      {list.length === 0 && (
        <p className="empty">
          No written question from 2024 to 2026 focused on this topic. It can still show up in multiple choice, so{' '}
          <a href={`#/practice/${topic.id}`}>try our questions</a>.
        </p>
      )}
      <ul className="exam-list">
        {list.map((e) => (
          <li key={e.id}>
            <div>
              <strong>{e.about}</strong>
              <span className="soft">
                {e.year}
                {e.set ? `, set ${e.set}` : ''}, question {e.q}
                {e.q === 1 ? ' (long)' : ' (short)'}
              </span>
            </div>
            <div className="row">
              {[
                ['question', 'Question'],
                ['scoring', 'Scoring guide'],
                ['samples', 'Student answers'],
              ].map(([key, name]) => (
                <a key={key} href={e[key]} target="_blank" rel="noreferrer" aria-label={`${name} for ${e.year}${e.set ? ` set ${e.set}` : ''} question ${e.q}, PDF`}>
                  {name}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="soft">
        More years and any updates are on the{' '}
        <a href={examPage[course]} target="_blank" rel="noreferrer">
          official past questions page
        </a>
        . Official multiple-choice practice is in AP Classroom, through your teacher.
      </p>
    </main>
  );
}
