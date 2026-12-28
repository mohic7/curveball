import { Component, Fragment } from 'react';
import { getState, newId, update } from '../lib/store.js';
import ViewTabs from '../components/ViewTabs.jsx';

export default class GraphLab extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dem: 0,
      sup: 0,
      tax: 0,
      tab: 0,
      draft: '',
      ans: -1,
      notes: getState().graphNotes,
    };
    this.drag = null;
  }
  grab(k, e) {
    e.preventDefault();
    const r = e.currentTarget.ownerSVGElement.getBoundingClientRect();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (x) {}
    this.drag = { k, x: e.clientX, y: e.clientY, z: 640 / r.width, from: this.state[k] };
  }
  renderVals() {
    const { dem, sup, tax, draft, ans, notes } = this.state;
    const X = (q) => 60 + q * 5,
      Y = (p) => 430 - p * 4,
      pts = (a) => a.map(([q, p]) => X(q) + ',' + Y(p)).join(' ');
    const A = 90 + dem,
      B = 10 - sup;
    const dl = (a) => {
      const e = Math.min(100, a / 0.8);
      return `M${X(0)} ${Y(a)}L${X(e)} ${Y(a - 0.8 * e)}`;
    };
    const sl = (b) => `M${X(0)} ${Y(b)}L${X(100)} ${Y(b + 80)}`;
    const Q0 = (A - B) / 1.6,
      P0 = (A + B) / 2,
      Q = (A - B - tax) / 1.6,
      Pb = A - 0.8 * Q,
      Ps = B + 0.8 * Q;
    const $ = (v) => '$' + (v / 10).toFixed(2),
      k = (v) => '$' + Math.round(v / 10) + 'k';
    const word = (v) => (v > 0 ? 'increased' : v < 0 ? 'decreased' : '');
    const set = (o) => this.setState(o),
      num = (key) => (e) => set({ [key]: +e.target.value });
    const desc = (n) =>
      [
        n.dem ? 'demand ' + (n.dem > 0 ? 'up' : 'down') : '',
        n.sup ? 'supply ' + (n.sup > 0 ? 'up' : 'down') : '',
        n.tax ? $(n.tax) + ' tax' : '',
      ]
        .filter(Boolean)
        .join(', ') || 'starting point';
    const opts = [
      'Price rises, quantity falls',
      'Price rises, quantity rises',
      'Price falls, quantity falls',
      'Price falls, quantity rises',
    ];
    const why = [
      'Correct. The frost shifts supply left along an unchanged demand curve. Choose “Frost hits farms” above to see it.',
      'Quantity would rise if demand increased. A frost changes supply. Which way does it shift?',
      'Both fall when demand decreases. Buyers want coffee as much as before, so look at supply.',
      'That is an increase in supply. A frost leaves less coffee at every price.',
    ];
    return {
      tabs: ['Notes', 'Quick check'].map((name, i) => ({
        name,
        on: this.state.tab === i,
        bg: this.state.tab === i ? '#A9B5FF' : '#191B2E',
        ink: this.state.tab === i ? '#0C0D16' : '#E8E9F5',
        go: () => this.setState({ tab: i }),
      })),
      t0: this.state.tab === 0,
      t1: this.state.tab === 1,
      dem,
      sup,
      tax,
      draft,
      q: Q.toFixed(0),
      pbShort: $(Pb),
      summary: `Supply and demand graph. Buyers pay ${$(Pb)} and ${Q.toFixed(0)} thousand cups are sold.`,
      d0: dem ? dl(90) : 'M0 0',
      s0: sup ? sl(10) : 'M0 0',
      d1: dl(A),
      s1: sl(B),
      csPts: pts([
        [0, A],
        [0, Pb],
        [Q, Pb],
      ]),
      psPts: pts([
        [0, B],
        [0, Ps],
        [Q, Ps],
      ]),
      taxPts: pts([
        [0, Pb],
        [Q, Pb],
        [Q, Ps],
        [0, Ps],
      ]),
      dwlPts: pts([
        [Q, Pb],
        [Q0, P0],
        [Q, Ps],
      ]),
      guides: `M60 ${Y(Pb)}H${X(Q)}V430` + (tax ? `M60 ${Y(Ps)}H${X(Q)}` : ''),
      qx: X(Q),
      pby: Y(Pb),
      pLabY: Y(Pb) + 5,
      dLab: Math.min(420, Y(Math.max(0, A - 80)) - 4),
      sLab: Y(B + 80) + 6,
      dWord: word(dem),
      sWord: word(sup),
      taxText: $(tax),
      setDem: num('dem'),
      setSup: num('sup'),
      setTax: num('tax'),
      grabD: (e) => this.grab('dem', e),
      grabS: (e) => this.grab('sup', e),
      move: (e) => {
        const d = this.drag;
        if (!d) return;
        const dq = (((e.clientX - d.x) * d.z) / 5) * 0.8,
          dp = (-(e.clientY - d.y) * d.z) / 4;
        const lim = d.k === 'dem' ? 15 : 10;
        set({ [d.k]: Math.round(Math.max(-lim, Math.min(lim, d.from + (d.k === 'dem' ? dq + dp : dq - dp)))) });
      },
      drop: () => {
        this.drag = null;
      },
      reset: () => set({ dem: 0, sup: 0, tax: 0 }),
      stories: [
        ['Frost hits farms', { dem: 0, sup: -10, tax: 0 }],
        ['Coffee goes viral', { dem: 14, sup: 0, tax: 0 }],
        ['City adds a tax', { dem: 0, sup: 0, tax: 20 }],
      ].map(([name, o]) => ({ name, go: () => set(o) })),
      stats: [
        [tax ? 'Buyers pay' : 'Price', $(Pb), 'transparent'],
        ['Sellers keep', $(Ps), 'transparent'],
        ['Consumer surplus', k(0.5 * (A - Pb) * Q), '#2F4A8F'],
        ['Producer surplus', k(0.5 * (Ps - B) * Q), '#5B3D8C'],
        ['Tax revenue', k(tax * Q), '#8D88C9'],
        ['Deadweight loss', k(0.5 * tax * (Q0 - Q)), '#E8E9F5'],
      ]
        .filter((s) => tax || !/Sellers|Tax|Dead/.test(s[0]))
        .map(([name, value, color]) => ({ name, value, color })),
      setDraft: (e) => set({ draft: e.target.value }),
      addNote: () => {
        if (!draft.trim()) return;
        const next = [{ id: newId(), text: draft.trim(), dem, sup, tax }, ...notes];
        set({ draft: '', notes: next });
        update({ graphNotes: next });
      },
      notes: notes.map((n) => ({
        text: n.text,
        at: desc(n),
        load: () => set({ dem: n.dem, sup: n.sup, tax: n.tax }),
        remove: () => {
          const next = notes.filter((x) => x !== n);
          set({ notes: next });
          update({ graphNotes: next });
        },
      })),
      answers: opts.map((text, i) => ({
        text,
        on: ans === i,
        pick: () => set({ ans: i }),
        edge: '#6B72A8',
        bg: ans !== i ? '#191B2E' : i === 0 ? '#7DA6FF' : '#D3A6FF',
        ink: ans === i ? '#0C0D16' : '#E8E9F5',
      })),
      feedback: ans < 0 ? 'Choose an answer to see why it works or doesn’t.' : why[ans],
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          style={{
            boxSizing: 'border-box',
            background: '#0C0D16',
            color: '#E8E9F5',
            fontFamily: 'Figtree, system-ui, sans-serif',
            fontSize: '16px',
            lineHeight: '1.45',
          }}
        >
          <main style={{ maxWidth: '1280px', margin: '0 auto', boxSizing: 'border-box', padding: '28px var(--side) 40px' }}>
            <ViewTabs group="graphs" here="graphs" />
            <h1 style={{ margin: '20px 0 0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '42px', lineHeight: '1.05' }}>
              The market for coffee
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: '18px' }}>Drag either curve, or use the sliders. Everything else follows.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 40px', marginTop: '24px' }}>
              <section aria-label="Graph" style={{ flex: '999 1 560px', minWidth: '0' }}>
                <svg
                  role="img"
                  aria-label={v.summary}
                  viewBox="0 0 640 480"
                  onPointerMove={v.move}
                  onPointerUp={v.drop}
                  onPointerCancel={v.drop}
                  style={{ display: 'block', width: '100%', height: 'auto', userSelect: 'none' }}
                >
                  <polygon points={v.csPts} fill="#2F4A8F"></polygon>
                  <polygon points={v.psPts} fill="#5B3D8C"></polygon>
                  <polygon points={v.taxPts} fill="#8D88C9"></polygon>
                  <polygon points={v.dwlPts} fill="#E8E9F5"></polygon>
                  <path d={v.d0} stroke="#7DA6FF" strokeWidth="2" strokeDasharray="5 7" fill="none"></path>
                  <path d={v.s0} stroke="#D3A6FF" strokeWidth="2" strokeDasharray="5 7" fill="none"></path>
                  <path d={v.guides} stroke="#E8E9F5" strokeWidth="1.5" strokeDasharray="3 5" fill="none"></path>
                  <path d="M60 14V430H590" stroke="#E8E9F5" strokeWidth="3" fill="none"></path>
                  <path d={v.d1} stroke="#7DA6FF" strokeWidth="6" strokeLinecap="round" fill="none"></path>
                  <path d={v.s1} stroke="#D3A6FF" strokeWidth="6" strokeLinecap="round" fill="none"></path>
                  <path
                    d={v.d1}
                    stroke="transparent"
                    strokeWidth="38"
                    fill="none"
                    onPointerDown={v.grabD}
                    style={{ cursor: 'grab', touchAction: 'none' }}
                  ></path>
                  <path
                    d={v.s1}
                    stroke="transparent"
                    strokeWidth="38"
                    fill="none"
                    onPointerDown={v.grabS}
                    style={{ cursor: 'grab', touchAction: 'none' }}
                  ></path>
                  <circle cx={v.qx} cy={v.pby} r="8" fill="#E8E9F5" stroke="#0C0D16" strokeWidth="3"></circle>
                  <text x="568" y={v.dLab} fontSize="19" fontWeight="700" fill="#7DA6FF">
                    Demand
                  </text>
                  <text x="568" y={v.sLab} fontSize="19" fontWeight="700" fill="#D3A6FF">
                    Supply
                  </text>
                  <text x="60" y="466" fontSize="16" fill="#E8E9F5">
                    Quantity (thousand cups)
                  </text>
                  <text x={v.qx} y="450" fontSize="16" fontWeight="700" textAnchor="middle" fill="#E8E9F5">
                    {v.q}
                  </text>
                  <text x="50" y={v.pLabY} fontSize="16" fontWeight="700" textAnchor="end" fill="#E8E9F5">
                    {v.pbShort}
                  </text>
                  <text x="70" y="24" fontSize="16" fill="#E8E9F5">
                    Price
                  </text>
                </svg>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                    gap: '16px 28px',
                    marginTop: '16px',
                  }}
                >
                  <label style={{ display: 'block' }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: '#7DA6FF' }}>
                      <span>Demand</span>
                      <span>{v.dWord}</span>
                    </span>
                    <input type="range" min="-15" max="15" step="1" value={v.dem} onChange={v.setDem} />
                  </label>
                  <label style={{ display: 'block' }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: '#D3A6FF' }}>
                      <span>Supply</span>
                      <span>{v.sWord}</span>
                    </span>
                    <input type="range" min="-10" max="10" step="1" value={v.sup} onChange={v.setSup} />
                  </label>
                  <label style={{ display: 'block' }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700' }}>
                      <span>Tax per cup</span>
                      <span>{v.taxText}</span>
                    </span>
                    <input type="range" min="0" max="24" step="1" value={v.tax} onChange={v.setTax} />
                  </label>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginTop: '16px' }}>
                  <span style={{ fontWeight: '600' }}>Try a story:</span>
                  {v.stories.map((s, i1) => (
                    <Fragment key={i1}>
                      <button
                        onClick={s.go}
                        style={{
                          minHeight: '44px',
                          padding: '0 16px',
                          border: '1.5px solid #6B72A8',
                          borderRadius: '999px',
                          background: '#191B2E',
                          color: '#E8E9F5',
                          fontSize: '15px',
                          fontWeight: '600',
                        }}
                      >
                        {s.name}
                      </button>
                    </Fragment>
                  ))}
                  <button
                    onClick={v.reset}
                    style={{
                      minHeight: '44px',
                      padding: '0 8px',
                      border: '0',
                      background: 'transparent',
                      color: '#E8E9F5',
                      fontSize: '15px',
                      fontWeight: '600',
                      textDecoration: 'underline',
                    }}
                  >
                    Reset
                  </button>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '18px 24px',
                    marginTop: '26px',
                    paddingTop: '22px',
                    borderTop: '1.5px solid #6B72A8',
                  }}
                >
                  {v.stats.map((s, i1) => (
                    <Fragment key={i1}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
                          <span
                            aria-hidden="true"
                            style={{ width: '14px', height: '14px', borderRadius: '4px', background: s.color }}
                          ></span>
                          {s.name}
                        </div>
                        <div style={{ fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '28px', lineHeight: '1.2' }}>
                          {s.value}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </section>
              <aside style={{ flex: '1 1 340px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div role="group" aria-label="Side panel" style={{ display: 'flex', gap: '8px' }}>
                  {v.tabs.map((t, i1) => (
                    <Fragment key={i1}>
                      <button
                        onClick={t.go}
                        aria-pressed={t.on}
                        style={{
                          minHeight: '44px',
                          padding: '0 18px',
                          border: '0',
                          borderRadius: '22px',
                          background: t.bg,
                          color: t.ink,
                          fontSize: '16px',
                          fontWeight: '600',
                        }}
                      >
                        {t.name}
                      </button>
                    </Fragment>
                  ))}
                </div>
                {v.t0 && (
                  <>
                    <section aria-label="Notes" style={{ background: '#2B2656', padding: '22px', borderRadius: '4px 4px 28px 4px' }}>
                      <h2 style={{ margin: '0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '24px' }}>
                        Notes on this graph
                      </h2>
                      <label htmlFor="note" style={{ display: 'block', marginTop: '10px' }}>
                        Your note keeps a copy of the graph as it is now.
                      </label>
                      <textarea
                        id="note"
                        rows="3"
                        value={v.draft}
                        onChange={v.setDraft}
                        placeholder="What did you notice?"
                        style={{
                          display: 'block',
                          width: '100%',
                          boxSizing: 'border-box',
                          marginTop: '10px',
                          padding: '12px',
                          border: '1.5px solid #6B72A8',
                          borderRadius: '8px',
                          background: '#191B2E',
                          color: '#E8E9F5',
                          fontSize: '16px',
                          lineHeight: '1.4',
                          resize: 'vertical',
                        }}
                      ></textarea>
                      <button
                        onClick={v.addNote}
                        style={{
                          minHeight: '44px',
                          marginTop: '10px',
                          padding: '0 20px',
                          border: '0',
                          borderRadius: '8px',
                          background: '#A9B5FF',
                          color: '#0C0D16',
                          fontSize: '16px',
                          fontWeight: '700',
                        }}
                      >
                        Pin note
                      </button>
                      {v.notes.map((n, i1) => (
                        <Fragment key={i1}>
                          <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #3A3F6B' }}>
                            <p style={{ margin: '0' }}>{n.text}</p>
                            <button
                              onClick={n.load}
                              style={{
                                minHeight: '44px',
                                padding: '0',
                                border: '0',
                                background: 'transparent',
                                color: '#E8E9F5',
                                fontSize: '15px',
                                fontWeight: '600',
                                textDecoration: 'underline',
                                textAlign: 'left',
                              }}
                            >
                              Show this graph: {n.at}
                            </button>{' '}
                            <button className="link" onClick={n.remove}>
                              Delete
                            </button>
                          </div>
                        </Fragment>
                      ))}
                    </section>
                  </>
                )}
                {v.t1 && (
                  <>
                    <section aria-label="Quick check">
                      <h2 style={{ margin: '0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '24px' }}>Quick check</h2>
                      <p style={{ margin: '8px 0 12px' }}>A frost damages coffee crops. What happens to the equilibrium?</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {v.answers.map((a, i1) => (
                          <Fragment key={i1}>
                            <button
                              onClick={a.pick}
                              aria-pressed={a.on}
                              style={{
                                minHeight: '48px',
                                padding: '8px 16px',
                                border: `2px solid ${a.edge}`,
                                borderRadius: '10px',
                                background: a.bg,
                                color: a.ink,
                                fontSize: '16px',
                                fontWeight: '600',
                                textAlign: 'left',
                              }}
                            >
                              {a.text}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                      <p aria-live="polite" style={{ margin: '12px 0 0', minHeight: '70px' }}>
                        {v.feedback}
                      </p>
                    </section>
                  </>
                )}
              </aside>
            </div>
          </main>
        </div>
      </>
    );
  }
}
