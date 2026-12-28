import { useMemo, useRef, useState } from 'react';
import { sections, units } from '../lib/course.js';
import { clearAll, clearMistake, getState, gradeCard, isDue, newId, replaceAll, update, useStore } from '../lib/store.js';

const tabs = ['Notes', 'Review', 'Backup'];

export default function Notebook() {
  const [tab, setTab] = useState(0);
  return (
    <main className="wrap">
      <h1>Your notebook</h1>
      <div role="group" aria-label="Notebook" className="tabs">
        {tabs.map((name, i) => (
          <button key={name} className="tab" aria-pressed={tab === i} onClick={() => setTab(i)}>
            {name}
          </button>
        ))}
      </div>
      {tab === 0 ? <Notes /> : tab === 1 ? <Review /> : <Backup />}
    </main>
  );
}

function Notes() {
  const saved = useStore();
  const [find, setFind] = useState('');
  const [undo, setUndo] = useState(null);
  const s = find.trim().toLowerCase();
  const hit = (...text) => text.join(' ').toLowerCase().includes(s);
  const written = sections.filter((x) => (saved.notes[x.id] ?? '').trim() && hit(x.name, x.where, saved.notes[x.id]));
  const free = saved.freeNotes.filter((n) => hit(n.title, n.body));
  const graph = saved.graphNotes.filter((n) => hit(n.text, 'coffee graph'));
  const edit = (id, change) => update((st) => ({ freeNotes: st.freeNotes.map((n) => (n.id === id ? { ...n, ...change } : n)) }));
  const remove = (n) => {
    setUndo(n);
    update((st) => ({ freeNotes: st.freeNotes.filter((x) => x.id !== n.id) }));
  };
  const nothing = !written.length && !free.length && !graph.length;

  return (
    <div className="notebook">
      <div className="row grow">
        <label className="search">
          <span className="hide">Search your notes</span>
          <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search your notes…" autoComplete="off" />
        </label>
        <button
          className="button"
          onClick={() => {
            setFind('');
            update((st) => ({ freeNotes: [{ id: newId(), title: '', body: '' }, ...st.freeNotes] }));
          }}
        >
          New note
        </button>
      </div>
      {undo && (
        <p role="status">
          Note deleted.{' '}
          <button
            className="link"
            onClick={() => {
              update((st) => ({ freeNotes: [undo, ...st.freeNotes] }));
              setUndo(null);
            }}
          >
            Undo
          </button>
        </p>
      )}
      {nothing && (
        <p className="empty">
          {s ? (
            'No note matches that search.'
          ) : (
            <>
              No notes yet. Write a new one here, or <a href="#/study">open a section</a> and write beside it.
            </>
          )}
        </p>
      )}
      {free.map((n) => (
        <section className="entry" key={n.id}>
          <input aria-label="Note title" value={n.title} placeholder="Title" onChange={(e) => edit(n.id, { title: e.target.value })} />
          <textarea
            aria-label="Note"
            rows={4}
            value={n.body}
            placeholder="Start writing…"
            onChange={(e) => edit(n.id, { body: e.target.value })}
          />
          <button className="link" onClick={() => remove(n)}>
            Delete note
          </button>
        </section>
      ))}
      {written.map((x) => (
        <section className="entry" key={x.id}>
          <h2>
            <a href={`#/study/${x.id}`}>{x.name}</a>
          </h2>
          <p className="soft">{x.where}</p>
          <p className="body">{saved.notes[x.id]}</p>
        </section>
      ))}
      {graph.map((n) => (
        <section className="entry" key={n.id}>
          <h2>
            <a href="#/graphs">Coffee graph</a>
          </h2>
          <p className="body">{n.text}</p>
        </section>
      ))}
    </div>
  );
}

function Review() {
  const saved = useStore();
  const [deck, setDeck] = useState('mine');
  const [flipped, setFlipped] = useState(false);
  const cards = useMemo(() => {
    const own = saved.myCards.map((c) => ({ ...c, where: 'Your flashcard' }));
    const from = deck === 'mine' ? sections.filter((s) => saved.done.includes(s.id)) : units.find((u) => u.id === deck).sections;
    return [
      ...(deck === 'mine' ? own : []),
      ...from.map((s) => ({ id: s.id, q: s.ask, a: s.answer, where: `${s.where}: ${s.name}`, href: `#/study/${s.id}` })),
    ];
  }, [deck, saved.done, saved.myCards]);
  const due = cards.filter((c) => isDue(c.id)).sort((a, b) => (saved.cards[a.id]?.due ?? 0) - (saved.cards[b.id]?.due ?? 0));
  const card = due[0];
  const grade = (ok) => {
    setFlipped(false);
    gradeCard(card.id, ok);
  };
  const mistakes = Object.entries(saved.mistakes);

  return (
    <div className="review">
      <section aria-label="Flashcards">
        <label className="deck">
          Cards from
          <select
            value={deck}
            onChange={(e) => {
              setDeck(e.target.value);
              setFlipped(false);
            }}
          >
            <option value="mine">Sections I understand, and my own</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.course} Unit {u.n}: {u.name}
              </option>
            ))}
          </select>
        </label>
        {card ? (
          <>
            <p className="soft">
              {due.length} {due.length === 1 ? 'card' : 'cards'} to go
            </p>
            <button className={flipped ? 'flash back' : 'flash'} onClick={() => setFlipped(!flipped)}>
              <span className="soft">{card.where}</span>
              <span className="face">{flipped ? card.a : card.q}</span>
              <span>{flipped ? 'Tap to see the question' : 'Tap to see the answer'}</span>
            </button>
            <div className="pair">
              <button className="button quiet" onClick={() => grade(false)}>
                Show again soon
              </button>
              <button className="button" onClick={() => grade(true)}>
                Got it
              </button>
            </div>
            {card.href && (
              <p>
                <a href={card.href}>Read this section</a>
              </p>
            )}
          </>
        ) : (
          <p className="empty">
            {cards.length
              ? 'All done for now. Cards come back later, just before you are likely to forget them.'
              : 'Mark a section as understood and its question will show up here. Or choose a unit above to start now.'}
          </p>
        )}
      </section>
      <section aria-label="Mistakes">
        <h2>Mistakes to revisit</h2>
        {mistakes.length ? (
          <ul className="plain">
            {mistakes.map(([key, m]) => (
              <li key={key}>
                <a href={m.href}>{m.name}</a>
                <span className="soft">Missed {m.n === 1 ? 'once' : `${m.n} times`}</span>
                <button className="link" onClick={() => clearMistake(key)}>
                  Clear
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="soft">None right now. Graphs you get wrong in Practice show up here.</p>
        )}
      </section>
    </div>
  );
}

function Backup() {
  const picker = useRef(null);
  const [said, setSaid] = useState('');
  const [sure, setSure] = useState(false);
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'curveball-notes.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const load = async (file) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || !('notes' in data)) throw new Error('not a backup');
      replaceAll(data);
      setSaid('Your notes are back.');
    } catch {
      setSaid('That file is not a Curveball backup. Choose the file you downloaded from this page.');
    }
  };
  return (
    <div className="backup">
      <p>
        Your notes, ideas and progress live in this browser only. Clearing your browsing data deletes them, so download a copy now and then.
        You can also use the file to move to another device.
      </p>
      <div className="row">
        <button className="button" onClick={download}>
          Download my notes
        </button>
        <button className="button quiet" onClick={() => picker.current.click()}>
          Load a backup
        </button>
        <input
          ref={picker}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            load(e.target.files[0]);
            e.target.value = '';
          }}
        />
      </div>
      <p className="soft">Loading a backup replaces what is here now.</p>
      <p role="status">{said}</p>
      <h2>Start over</h2>
      {sure ? (
        <div className="row">
          <button
            className="button danger"
            onClick={() => {
              clearAll();
              setSure(false);
              setSaid('Everything was deleted.');
            }}
          >
            Delete all my notes and progress
          </button>
          <button className="button quiet" onClick={() => setSure(false)}>
            Keep them
          </button>
        </div>
      ) : (
        <button className="button quiet" onClick={() => setSure(true)}>
          Delete everything…
        </button>
      )}
    </div>
  );
}
