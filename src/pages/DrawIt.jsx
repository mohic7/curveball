import { Component, Fragment } from 'react';
import { problems } from '../data/practice.js';
import ViewTabs from '../components/ViewTabs.jsx';
import { clearMistake, recordMistake } from '../lib/store.js';

const blank = { y: '', x: '', down: '', up: '', shift: '', checked: false };
// Short names for the graph itself, as students would write them.
const short = (t) =>
  ({ 'Aggregate demand': 'AD', 'Short-run aggregate supply': 'SRAS' })[t] ?? t.replace(/^(Demand|Supply) (for|of) .*/, '$1');
const order = (list) => [...list].sort((a, b) => a.localeCompare(b));

export default class DrawIt extends Component {
  constructor(props) {
    super(props);
    const i = problems.findIndex((p) => p.id === props.id);
    this.state = { ...blank, i: Math.max(0, i) };
  }
  componentDidUpdate(before) {
    if (before.id === this.props.id) return;
    const i = problems.findIndex((p) => p.id === this.props.id);
    if (i >= 0 && i !== this.state.i) this.setState({ ...blank, i });
  }
  open(i) {
    const n = (i + problems.length) % problems.length;
    this.setState({ ...blank, i: n });
    window.location.hash = `#/draw/${problems[n].id}`;
  }
  check() {
    const s = this.state,
      p = problems[s.i];
    const right = s.shift === p.shift && ['y', 'x', 'down', 'up'].every((key) => s[key] === p[key]);
    if (right) clearMistake(p.id);
    else if (!s.checked) recordMistake(p.id, p.name, `#/draw/${p.id}`);
    this.setState({ checked: true });
  }
  renderVals() {
    const q = problems[this.state.i];
    const s = this.state,
      set = (o) => this.setState({ ...o, checked: false });
    const on = !!s.shift,
      dem = s.shift[0] === 'd',
      right = s.shift[1] === 'r',
      k = right ? 90 : -90;
    const nx = on ? 300 + k / 2 : 300,
      ny = on ? 220 + (dem === right ? -42 : 42) : 220;
    const pts = [
      ['Axes labeled', s.y === q.y && s.x === q.x, 'Both axes are right.', `This graph needs “${q.y}” going up and “${q.x}” going across.`],
      [
        'Both curves labeled',
        s.down === q.down && s.up === q.up,
        'Both curves are right.',
        'Every curve needs a name. One is missing or mixed up.',
      ],
      ['Correct shift', s.shift === q.shift, q.why, q.hint],
      ['New equilibrium shown', s.shift === q.shift, q.result, 'This follows from the shift, so fix that first.'],
    ];
    const got = pts.filter((p) => p[1]).length;
    const opt = { y: order([q.y, q.x, ...q.wrongAxes]), c: order([q.down, q.up, ...q.wrongCurves]) };
    const field = (key, name, options) => ({ name, options, value: s[key], set: (e) => set({ [key]: e.target.value }) });
    const suffix = (t, n) => (t ? short(t) + (on ? n : '') : 'No label');
    return {
      yText: s.y || 'No label',
      xText: s.x || 'No label',
      downText: suffix(s.down, on && dem ? ' 1' : ''),
      upText: suffix(s.up, on && !dem ? ' 1' : ''),
      dx: dem && right ? 385 : 455,
      sx: on && !dem && right ? 380 : 458,
      lx: dem ? (right ? 545 : 275) : right ? 505 : 290,
      ly: dem ? (right ? 350 : 382) : 70,
      newInk: dem ? '#7DA6FF' : '#D3A6FF',
      newText: !on ? '' : (dem ? s.down : s.up) ? short(dem ? s.down : s.up) + ' 2' : 'No label',
      dw: 5,
      sw: 5,
      guide0: 'M90 220H300V390',
      guide1: on ? `M90 ${ny}H${nx}V390` : 'M0 0',
      newCurve: !on ? 'M0 0' : dem ? `M${right ? '240 80' : '90 108'}L${450 + k} 360` : `M${right ? '240 360' : '90 332'}L${450 + k} 80`,
      newColor: dem ? '#7DA6FF' : '#D3A6FF',
      nx,
      ny,
      nr: on ? 7 : 0,
      p2: on ? 'P₂' : '',
      q2: on ? 'Q₂' : '',
      p2y: ny + 6,
      fields: [
        field('y', 'Vertical axis', opt.y),
        field('x', 'Horizontal axis', opt.y),
        field('down', 'Downward-sloping curve', opt.c),
        field('up', 'Upward-sloping curve', opt.c),
      ],
      shifts: [
        ['dr', 'Down-sloping curve right'],
        ['dl', 'Down-sloping curve left'],
        ['sr', 'Up-sloping curve right'],
        ['sl', 'Up-sloping curve left'],
      ].map(([id, name]) => ({
        name,
        on: s.shift === id,
        bg: s.shift === id ? '#A9B5FF' : '#191B2E',
        ink: s.shift === id ? '#0C0D16' : '#E8E9F5',
        go: () => set({ shift: s.shift === id ? '' : id }),
      })),
      check: () => this.check(),
      q,
      number: `${q.course}, problem ${s.i + 1} of ${problems.length}`,
      full: s.checked && got === 4,
      prev: () => this.open(s.i - 1),
      next: () => this.open(s.i + 1),
      score: !s.checked ? 'Ready when you are' : got === 4 ? '4 of 4 points. Full marks.' : `${got} of 4 points so far`,
      points: pts.map(([name, ok, good, bad]) => ({
        name,
        note: !s.checked ? '' : got === 4 ? good : name === pts.find((p) => !p[1])[0] ? bad : '',
        fill: !s.checked ? '#191B2E' : ok ? '#7DA6FF' : '#191B2E',
        mark: !s.checked ? 'M0 0' : ok ? 'M8 13.5L11.5 17L18 9.5' : 'M9 9L17 17M17 9L9 17',
        markInk: ok ? '#0C0D16' : '#D3A6FF',
      })),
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
            fontFamily: 'var(--text)',
            fontSize: '16px',
            lineHeight: '1.45',
          }}
        >
          <main style={{ maxWidth: '1280px', margin: '0 auto', boxSizing: 'border-box', padding: '28px var(--side) 40px' }}>
            <ViewTabs group="practice" here="draw" />
            <p className="soft" style={{ marginTop: '18px' }}>{v.number}</p>
            <h1 style={{ margin: '0', fontFamily: 'var(--display)', fontWeight: 'var(--heavy)', fontSize: '42px', lineHeight: '1.05' }}>
              {v.q.name}
            </h1>
            <p style={{ margin: '12px 0 0', fontSize: '20px', lineHeight: '1.4', maxWidth: '820px' }}>{v.q.text}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px 48px', marginTop: '30px' }}>
              <section aria-label="Your graph" style={{ flex: '999 1 520px', minWidth: '0' }}>
                <svg
                  role="img"
                  aria-label="Your graph so far"
                  viewBox="0 0 640 470"
                  style={{ display: 'block', width: '100%', height: 'auto', background: '#131524', borderRadius: '6px' }}
                >
                  <path d="M90 40V390H600" fill="none" stroke="#E8E9F5" strokeWidth="3"></path>
                  <path d={v.guide0} fill="none" stroke="#E8E9F5" strokeWidth="1.5" strokeDasharray="4 5"></path>
                  <path d="M150 80L450 360" stroke="#7DA6FF" strokeWidth={v.dw} strokeLinecap="round"></path>
                  <path d="M150 360L450 80" stroke="#D3A6FF" strokeWidth={v.sw} strokeLinecap="round"></path>
                  <path d={v.newCurve} stroke={v.newColor} strokeWidth="5" strokeLinecap="round"></path>
                  <path d={v.guide1} fill="none" stroke="#E8E9F5" strokeWidth="1.5" strokeDasharray="4 5"></path>
                  <circle cx="300" cy="220" r="7" fill="#E8E9F5"></circle>
                  <circle cx={v.nx} cy={v.ny} r={v.nr} fill="#E8E9F5"></circle>
                  <text x="90" y="28" fontSize="18" fontWeight="700" fill="#E8E9F5">
                    {v.yText}
                  </text>
                  <text x="600" y="446" fontSize="18" fontWeight="700" textAnchor="end" fill="#E8E9F5">
                    {v.xText}
                  </text>
                  <text x={v.dx} y="382" fontSize="18" fontWeight="700" fill="#7DA6FF">
                    {v.downText}
                  </text>
                  <text x={v.sx} y="70" fontSize="18" fontWeight="700" fill="#D3A6FF">
                    {v.upText}
                  </text>
                  <text x={v.lx} y={v.ly} fontSize="18" fontWeight="700" fill={v.newInk}>
                    {v.newText}
                  </text>
                  <text x="80" y="226" fontSize="17" textAnchor="end" fill="#E8E9F5">
                    P₁
                  </text>
                  <text x="300" y="414" fontSize="17" textAnchor="middle" fill="#E8E9F5">
                    Q₁
                  </text>
                  <text x="80" y={v.p2y} fontSize="17" textAnchor="end" fill="#E8E9F5">
                    {v.p2}
                  </text>
                  <text x={v.nx} y="414" fontSize="17" textAnchor="middle" fill="#E8E9F5">
                    {v.q2}
                  </text>
                </svg>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                    gap: '16px 24px',
                    marginTop: '22px',
                  }}
                >
                  {v.fields.map((f, i1) => (
                    <Fragment key={i1}>
                      <label style={{ display: 'block', fontWeight: '600' }}>
                        {f.name}
                        <select
                          value={f.value}
                          onChange={f.set}
                          style={{
                            display: 'block',
                            width: '100%',
                            minHeight: '48px',
                            marginTop: '6px',
                            padding: '0 12px',
                            border: '1.5px solid #6B72A8',
                            borderRadius: '8px',
                            background: '#191B2E',
                            color: '#E8E9F5',
                            fontSize: '16px',
                          }}
                        >
                          <option value="">Choose a label</option>
                          {f.options.map((o, i2) => (
                            <Fragment key={i2}>
                              <option value={o}>{o}</option>
                            </Fragment>
                          ))}
                        </select>
                      </label>
                    </Fragment>
                  ))}
                </div>
                <div
                  role="group"
                  aria-label="Shift a curve"
                  style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginTop: '20px' }}
                >
                  <span style={{ fontWeight: '600', width: '100%' }}>What shifts?</span>
                  {v.shifts.map((s, i1) => (
                    <Fragment key={i1}>
                      <button
                        onClick={s.go}
                        aria-pressed={s.on}
                        style={{
                          minHeight: '48px',
                          padding: '0 18px',
                          border: '1.5px solid #6B72A8',
                          borderRadius: '999px',
                          background: s.bg,
                          color: s.ink,
                          fontSize: '16px',
                          fontWeight: '600',
                        }}
                      >
                        {s.name}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section aria-label="Score" style={{ flex: '1 1 340px', minWidth: '0' }}>
                <button
                  onClick={v.check}
                  style={{
                    width: '100%',
                    minHeight: '56px',
                    border: '0',
                    borderRadius: '10px',
                    background: '#A9B5FF',
                    color: '#0C0D16',
                    fontSize: '18px',
                    fontWeight: '700',
                  }}
                >
                  Check my graph
                </button>
                <div className="pair">
                  <button className="button quiet" onClick={v.prev}>
                    Previous
                  </button>
                  <button className={v.full ? 'button' : 'button quiet'} onClick={v.next}>
                    Next problem
                  </button>
                </div>
                <h2
                  aria-live="polite"
                  style={{
                    margin: '26px 0 0',
                    fontFamily: 'var(--display)',
                    fontWeight: 'var(--heavy)',
                    fontSize: '28px',
                    lineHeight: '1.15',
                  }}
                >
                  {v.score}
                </h2>
                <ul style={{ listStyle: 'none', margin: '14px 0 0', padding: '0' }}>
                  {v.points.map((p, i1) => (
                    <Fragment key={i1}>
                      <li style={{ display: 'flex', gap: '14px', padding: '16px 0', borderTop: '1.5px solid #6B72A8' }}>
                        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" style={{ flex: 'none' }}>
                          <circle cx="13" cy="13" r="11.5" fill={p.fill} stroke="#E8E9F5" strokeWidth="2"></circle>
                          <path
                            d={p.mark}
                            fill="none"
                            stroke={p.markInk}
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                        <div>
                          <strong style={{ fontWeight: '700' }}>{p.name}</strong>
                          <p style={{ margin: '3px 0 0' }}>{p.note}</p>
                        </div>
                      </li>
                    </Fragment>
                  ))}
                </ul>
                <div style={{ marginTop: '14px', padding: '18px 20px', background: '#2B2656', borderRadius: '4px 4px 24px 4px' }}>
                  <strong style={{ fontWeight: '700' }}>Now draw it by hand</strong>
                  <p style={{ margin: '4px 0 0' }}>
                    The exam’s free-response section is on paper. Sketch this graph once without looking, then compare.
                  </p>
                </div>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
