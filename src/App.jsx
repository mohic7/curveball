import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { canSave, useStore } from './lib/store.js';
import Cosmos from './pages/Cosmos.jsx';

const pages = {
  cosmos: { name: 'Explore', title: 'Idea cosmos', Page: Cosmos },
  spiral: { name: 'Explore', title: 'Topic spiral', Page: lazy(() => import('./pages/Spiral.jsx')) },
  map: { name: 'Explore', title: 'Map', Page: lazy(() => import('./pages/CourseMap.jsx')) },
  study: { name: 'Study', title: 'Notes', Page: lazy(() => import('./pages/Study.jsx')) },
  graphs: { name: 'Graphs', title: 'Move the graph', Page: lazy(() => import('./pages/GraphLab.jsx')) },
  layers: { name: 'Graphs', title: 'Take the graph apart', Page: lazy(() => import('./pages/Layers.jsx')) },
  'heat-map': { name: 'Graphs', title: 'Profit heat map', Page: lazy(() => import('./pages/HeatMap.jsx')) },
  'what-if': { name: 'What if', title: 'What if', Page: lazy(() => import('./pages/WhatIf.jsx')) },
  practice: { name: 'Practice', title: 'Graph practice', Page: lazy(() => import('./pages/Practice.jsx')) },
  notebook: { name: 'Notebook', title: 'Notebook', Page: lazy(() => import('./pages/Notebook.jsx')) },
};
const menu = [
  ['cosmos', 'Explore'],
  ['study', 'Study'],
  ['graphs', 'Graphs'],
  ['what-if', 'What if'],
  ['practice', 'Practice'],
  ['notebook', 'Notebook'],
];

// Addresses look like #/study/micro-2.3. Plain #study also works.
const parse = () => {
  const [page, id] = decodeURIComponent(window.location.hash.replace(/^#\/?/, '')).split('/');
  return { page: pages[page] ? page : 'cosmos', id };
};

export default function App() {
  const [route, setRoute] = useState(parse);
  const main = useRef(null);
  const first = useRef(true);
  useStore();

  useEffect(() => {
    const go = () => setRoute(parse());
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);

  const { page, id } = route;
  const { Page, name, title } = pages[page];
  useEffect(() => {
    document.title = `${title} | Curveball`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [page, title]);

  return (
    <>
      <button className="skip" onClick={() => main.current?.focus()}>
        Skip to content
      </button>
      <header className="top">
        <a className="brand" href="#/cosmos">
          Curveball
        </a>
        <nav aria-label="Main">
          {menu.map(([to, label]) => (
            <a key={to} href={`#/${to}`} aria-current={label === name ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      {!canSave() && (
        <p className="warning" role="status">
          This browser is not letting the site save. Your notes will be lost when you close the page.
        </p>
      )}
      <div ref={main} tabIndex={-1} className="page">
        <Suspense fallback={<p className="loading">Loading…</p>}>
          <Page key={page} id={id} />
        </Suspense>
      </div>
      <footer className="foot">
        AP is a trademark of the College Board, which is not affiliated with this site and does not endorse it. Your notes stay in this
        browser.
      </footer>
    </>
  );
}
