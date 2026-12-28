import { useState } from 'react';
import ViewTabs from '../components/ViewTabs.jsx';
import { sectionById, unitsOf } from '../lib/course.js';
import { update, useStore } from '../lib/store.js';

export default function CourseMap() {
  const saved = useStore();
  const last = sectionById[saved.last];
  const [course, setCourse] = useState(last?.course ?? 'Micro');
  const [open, setOpen] = useState(last ? Number(last.unitId.split('-')[1]) - 1 : 0);
  const list = unitsOf(course),
    unit = list[open],
    n = unit.sections.length;
  const total = list.reduce((sum, u) => sum + u.sections.length, 0);
  const doneIn = (u) => u.sections.filter((s) => saved.done.includes(s.id)).length;
  const date = saved.exam[course];
  const days = date ? Math.ceil((new Date(`${date}T00:00`) - new Date()) / 864e5) : -1;

  const uy = (i) => 7 + i * 17.2;
  const gap = Math.min(14, 88 / Math.max(1, n - 1));
  const top = Math.max(6, Math.min(94 - (n - 1) * gap, uy(open) - ((n - 1) * gap) / 2));
  const ty = (j) => top + j * gap;

  return (
    <main className="wrap">
      <ViewTabs group="explore" here="map" />
      <div className="split-head">
        <div>
          <h1>Pick a unit, then a topic</h1>
          <p className="soft">
            {list.reduce((sum, u) => sum + doneIn(u), 0)} of {total} {course} topics understood
          </p>
        </div>
        <div className="row">
          <label className="exam">
            <span>{days >= 0 ? `${days} days to your ${course} exam` : `Your ${course} exam date`}</span>
            <input type="date" value={date} onChange={(e) => update((s) => ({ exam: { ...s.exam, [course]: e.target.value } }))} />
          </label>
          <div role="group" aria-label="Course" className="switch">
            {['Micro', 'Macro'].map((name) => (
              <button
                key={name}
                aria-pressed={course === name}
                onClick={() => {
                  setCourse(name);
                  setOpen(0);
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="tree">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          {list.map((u, i) => (
            <path
              key={u.id}
              d={`M15 50C21 50 19 ${uy(i)} 26 ${uy(i)}`}
              stroke={i === open ? '#a9b5ff' : '#5a609a'}
              strokeWidth={i === open ? 4 : 1.5}
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          ))}
          {unit.sections.map((s, j) => (
            <path
              key={s.id}
              d={`M56 ${uy(open)}C63 ${uy(open)} 60 ${ty(j)} 68 ${ty(j)}`}
              stroke="#7f68b8"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          ))}
        </svg>
        <div className="hub">
          <strong>AP {course}</strong>
        </div>
        {list.map((u, i) => (
          <button key={u.id} className="branch" style={{ top: `${uy(i)}%` }} aria-pressed={i === open} onClick={() => setOpen(i)}>
            <b>{u.n}</b>
            <span>{u.name}</span>
            <small>
              {doneIn(u)}/{u.sections.length}
            </small>
          </button>
        ))}
        {unit.sections.map((s, j) => {
          const ok = saved.done.includes(s.id),
            begun = !!saved.seen[s.id];
          return (
            <a key={s.id} className="leaf" style={{ top: `${ty(j)}%` }} href={`#/study/${s.id}`}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="8" fill={ok ? '#7da6ff' : 'none'} stroke="#7da6ff" strokeWidth="3" />
                {!ok && begun && <path d="M10 2A8 8 0 0 0 10 18Z" fill="#7da6ff" />}
              </svg>
              <span>{s.name}</span>
              {ok ? <small>Understood</small> : begun ? <small>Started</small> : null}
            </a>
          );
        })}
      </div>

      <ol className="tree-list">
        {list.map((u, i) => (
          <li key={u.id}>
            <button aria-expanded={i === open} onClick={() => setOpen(i)}>
              <b>{u.n}</b>
              <span>{u.name}</span>
              <small>
                {doneIn(u)}/{u.sections.length}
              </small>
            </button>
            {i === open && (
              <ul>
                {u.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#/study/${s.id}`}>
                      {s.name}
                      {saved.done.includes(s.id) && <small> Understood</small>}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </main>
  );
}
