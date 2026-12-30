import { useEffect, useState } from 'react';
import Figure, { stepsOf } from '../components/Figure.jsx';
import ViewTabs from '../components/ViewTabs.jsx';
import { figures } from '../data/moreFigures.js';
import { library } from '../data/library.js';
import { graphByKey, nearGraphs, playFor, sectionById, unitsOf } from '../lib/course.js';

let lastCourse = 'Micro';

export default function GraphLibrary({ id }) {
  const g = graphByKey[id];
  return g ? <One key={g.key} g={g} /> : <All />;
}

function All() {
  const [course, setCourse] = useState(lastCourse);
  const [must, setMust] = useState(false);
  const pick = (c) => {
    lastCourse = c;
    setCourse(c);
  };
  const shown = library.filter((g) => sectionById[g.home].course === course && (!must || g.must));
  return (
    <main className="wrap">
      <ViewTabs group="graphs" here="graph-library" />
      <div className="split-head">
        <div>
          <h1>Every graph, by topic</h1>
          <p className="soft">Choose one to see what it means and draw it step by step.</p>
        </div>
        <div className="row">
          <div role="group" aria-label="Course" className="switch">
            {['Micro', 'Macro'].map((c) => (
              <button key={c} aria-pressed={course === c} onClick={() => pick(c)}>
                {c}
              </button>
            ))}
          </div>
          <button className="button quiet" aria-pressed={must} onClick={() => setMust(!must)}>
            {must ? 'Show all graphs' : 'Only the must-know ones'}
          </button>
        </div>
      </div>
      {unitsOf(course).map((u) => {
        const topics = u.sections.map((s) => [s, shown.filter((g) => g.home === s.id)]).filter(([, list]) => list.length);
        return (
          topics.length > 0 && (
            <section className="unit-graphs" key={u.id}>
              <h2>
                Unit {u.n}: {u.name}
              </h2>
              {topics.map(([s, list]) => (
                <div className="topic-graphs" key={s.id}>
                  <h3>
                    <a href={`#/study/${s.id}`}>
                      {s.n} {s.name}
                    </a>
                  </h3>
                  <ul className="thumbs">
                    {list.map((x) => (
                      <li key={x.key} className={figures[x.key].type === 'pair' ? 'wide' : undefined}>
                        <a href={`#/graph-library/${x.key}`}>
                          <span aria-hidden="true">
                            <Figure name={x.key} />
                          </span>
                          <strong>{x.name}</strong>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )
        );
      })}
    </main>
  );
}

function One({ g }) {
  const fig = figures[g.key];
  const steps = stepsOf(fig);
  const [step, setStep] = useState(null);
  const home = sectionById[g.home];
  const list = library.filter((x) => sectionById[x.home].course === home.course);
  const at = list.indexOf(g);
  const play = playFor(g.home);
  lastCourse = home.course;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="wrap">
      <ViewTabs group="graphs" here="graph-library" />
      <p className="soft back">
        <a href="#/graph-library">All graphs</a>
      </p>
      <h1>{g.name}</h1>
      <div className={fig.type === 'pair' ? 'one-graph pairwise' : 'one-graph'}>
        <div>
          <Figure name={g.key} step={step ?? undefined} />
          {step === null ? (
            <div className="row stepper">
              <button className="button" onClick={() => setStep(0)}>
                Draw it step by step
              </button>
            </div>
          ) : (
            <div className="stepper">
              <p aria-live="polite">
                <strong>
                  Step {step + 1} of {steps.length}.
                </strong>{' '}
                {fig.type === 'pair' && `${steps[step].side ? fig.right.title : fig.left.title}: `}
                {steps[step].text}
              </p>
              <div className="row">
                <button className="button quiet" disabled={step === 0} onClick={() => setStep(step - 1)}>
                  Back
                </button>
                {step < steps.length - 1 ? (
                  <button className="button" onClick={() => setStep(step + 1)}>
                    Next step
                  </button>
                ) : (
                  <button className="button" onClick={() => setStep(null)}>
                    Done
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
        <div>
          <p className="lead">{g.see}</p>
          {play && (
            <p className="play">
              <a href={play.href}>{play.text}</a>
            </p>
          )}
          <h2>Where it is used</h2>
          <ul className="plain">
            {[g.home, ...g.also].map((id) => (
              <li key={id}>
                <a href={`#/study/${id}`}>{sectionById[id].name}</a>
                <span className="soft">{sectionById[id].course} {sectionById[id].n}</span>
              </li>
            ))}
          </ul>
          <h2>Connected graphs</h2>
          <ul className="plain">
            {nearGraphs(g).map((x) => (
              <li key={x.key}>
                <a href={`#/graph-library/${x.key}`}>{x.name}</a>
              </li>
            ))}
          </ul>
          <p className="play">
            <a href={`#/cosmos/${g.home}`}>See it in the cosmos</a>
          </p>
        </div>
      </div>
      <div className="pair ends">
        {at > 0 ? (
          <a className="button quiet" href={`#/graph-library/${list[at - 1].key}`}>
            Previous: {list[at - 1].name}
          </a>
        ) : (
          <span />
        )}
        {at < list.length - 1 ? (
          <a className="button quiet" href={`#/graph-library/${list[at + 1].key}`}>
            Next: {list[at + 1].name}
          </a>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
}
