import { Component, Fragment } from 'react';
import { sections } from '../lib/course.js';
import { getState, update } from '../lib/store.js';
import ViewTabs from '../components/ViewTabs.jsx';

export default class Spiral extends Component {
  constructor(props) {
    super(props);
    this.pos = Math.max(
      0,
      sections.findIndex((t) => t.id === getState().last),
    );
    this.target = this.pos;
    this.time = 0;
    this.push = 0;
    this.stage = null;
    this.water = null;
    this.all = this.topics();
    this.state = { front: this.pos, q: '', course: 'All', still: false, pins: getState().pins };
    this.stageRef = (el) => {
      this.stage = el;
    };
    this.waterRef = (el) => {
      this.water = el;
    };
  }
  tall() {
    return Math.min(312, (this.stage ? this.stage.clientHeight : 772) * 0.4);
  }
  topics() {
    return sections.map((t) => ({ id: t.id, name: t.name, c: t.course, unit: t.where }));
  }
  list() {
    return this.state.course === 'All' ? this.all : this.all.filter((t) => t.c === this.state.course);
  }
  place(i, n) {
    let d = ((((i - this.pos + 2) % n) + n) % n) - 2;
    const s = Math.exp(-0.07 * d),
      a = Math.PI / 2 - d * 0.7;
    const w = this.stage ? this.stage.clientWidth : 900,
      rx = Math.min(350, w * 0.4) * s,
      ry = this.tall() * s;
    const far = Math.max(0, Math.min(1, (d - 7.2) / 1.6));
    const op = d < 0 ? Math.max(0, 1 + d / 1.3) : Math.max(0, Math.min(1, (9.5 - d) / 2.5));
    return {
      d,
      tf: `translate(${(Math.cos(a) * rx).toFixed(1)}px, ${(Math.sin(a) * ry).toFixed(1)}px) scale(${(s * (Math.abs(d) < 0.5 ? 1.12 : 1) * (1 - 0.59 * far)).toFixed(3)}, ${(s * (Math.abs(d) < 0.5 ? 1.12 : 1)).toFixed(3)})`,
      br: far > 0.3 ? '95px / 39px' : '39px',
      op: op.toFixed(2),
      z: 100 - Math.round(Math.abs(d) * 2),
      pe: d < -0.6 || d > 7.5 ? 'none' : 'auto',
      lo: Math.max(0, Math.min(1, (8 - d) / 1.2)).toFixed(2),
    };
  }
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.mqOn = () => this.setState({ still: this.mq.matches });
    this.mq.addEventListener('change', this.mqOn);
    if (this.mq.matches) this.mqOn();
    this.wheel = (e) => {
      e.preventDefault();
      this.target += Math.max(-1.2, Math.min(1.2, (e.deltaY || e.deltaX) * 0.008));
      clearTimeout(this.snapT);
      this.snapT = setTimeout(() => {
        this.target = Math.round(this.target);
      }, 180);
    };
    this.stage.addEventListener('wheel', this.wheel, { passive: false });
    this.drops = Array.from({ length: 110 }, (_, i) => ({
      a: ((i * 0.7548777) % 1) * Math.PI * 2,
      u: (i * 0.6180339) % 1,
      v: 0.6 + ((i * 0.377) % 1) * 0.8,
      w: 0.6 + ((i * 0.729) % 1) * 1.9,
    }));
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.step(dt);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.snapT);
    if (this.mq) this.mq.removeEventListener('change', this.mqOn);
    if (this.stage && this.wheel) this.stage.removeEventListener('wheel', this.wheel);
  }
  step(dt) {
    if (!this.stage) return;
    const n = this.list().length,
      before = this.pos,
      still = this.state.still;
    this.pos = still ? this.target : this.pos + (this.target - this.pos) * (1 - Math.exp(-dt * 5));
    if (Math.abs(this.target - this.pos) < 0.001) this.pos = this.target;
    const speed = dt ? (this.pos - before) / dt : 0;
    this.push += (speed - this.push) * Math.min(1, dt * 6);
    if (this.pos !== before || this.dirty) {
      this.dirty = false;
      this.stage.querySelectorAll('[data-i]').forEach((el) => {
        const p = this.place(+el.dataset.i, n);
        el.style.transform = p.tf;
        el.style.opacity = p.op;
        el.style.zIndex = p.z;
        el.style.borderRadius = p.br;
        el.style.pointerEvents = p.pe;
        el.firstElementChild.style.opacity = p.lo;
      });
      const f = ((Math.round(this.pos) % n) + n) % n;
      if (f !== this.state.front) this.setState({ front: f });
    }
    if (!still) this.time += dt * (0.05 + this.push * 0.35);
    this.paint(still);
  }
  paint(still) {
    const c = this.water,
      w = c.clientWidth,
      h = c.clientHeight;
    if (!w) return;
    const key = [w, h, still].join();
    if (still && this.key === key) return;
    this.key = key;
    const r = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== Math.round(w * r)) {
      c.width = Math.round(w * r);
      c.height = Math.round(h * r);
    }
    const g = c.getContext('2d');
    g.setTransform(r, 0, 0, r, 0, 0);
    g.clearRect(0, 0, w, h);
    g.lineCap = 'round';
    const cx = w / 2,
      cy = h * 0.45,
      X = Math.min(350, w * 0.4) / this.tall();
    for (const p of this.drops) {
      const u = (((p.u - this.time * 0.12 * p.v) % 1) + 1) % 1,
        R = 14 * Math.pow(46, u),
        A = p.a - Math.log(R / 14) * 10 * 0.62;
      const mix = Math.min(1, R / 420),
        fade = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4);
      g.strokeStyle = `rgba(${Math.round(190 - 95 * mix)},${Math.round(130 + 20 * mix)},255,${(0.17 * fade).toFixed(3)})`;
      g.lineWidth = p.w * (0.5 + mix);
      g.beginPath();
      for (let k = 0; k <= 9; k++) {
        const q = R * Math.exp(k * 0.0075),
          b = A - k * 0.05,
          m = q + Math.sin(b * 3 + this.time * 2) * q * 0.025;
        g[k ? 'lineTo' : 'moveTo'](cx + Math.cos(b) * m * X, cy + Math.sin(b) * m);
      }
      g.stroke();
    }
  }
  goTo(i, n) {
    let d = (((i - this.target) % n) + n) % n;
    if (d > n / 2) d -= n;
    this.target = Math.round(this.target + d);
  }
  renderVals() {
    const { front, q, course, still, pins } = this.state,
      L = this.list(),
      n = L.length,
      f = L[front % n];
    const href = (t) => `#/study/${t.id}`;
    const seen = getState().seen;
    const score = (t) => (pins.includes(t.id) ? 1e6 : 0) + (seen[t.id]?.n ?? 0);
    const s = q.trim().toLowerCase();
    const rows = s
      ? L.filter((t) => t.name.toLowerCase().includes(s)).slice(0, 7)
      : L.filter(score)
          .sort((a, b) => score(b) - score(a))
          .slice(0, 5);
    return {
      stageRef: this.stageRef,
      waterRef: this.waterRef,
      q,
      still,
      front: { ...f, href: href(f) },
      cards: L.map((t, i) => {
        const p = this.place(i, n),
          on = i === front % n;
        return {
          ...p,
          i,
          name: t.name,
          tab: p.pe === 'auto' && p.d < 8 ? 0 : -1,
          go: () => {
            if (!this.moved) this.goTo(i, n);
          },
          bg: on ? '#C9CFFF' : t.c === 'Micro' ? '#1D2B57' : '#36285F',
          ink: on ? '#0C0D16' : '#F2F2FC',
          edge: on ? '#C9CFFF' : t.c === 'Micro' ? '#5C7BD0' : '#9A78D6',
        };
      }),
      prev: () => {
        this.target = Math.round(this.target) - 1;
      },
      next: () => {
        this.target = Math.round(this.target) + 1;
      },
      keys: (e) => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) {
          e.preventDefault();
          this.target = Math.round(this.target) + k;
        }
      },
      down: (e) => {
        this.moved = false;
        this.from = { x: e.clientX, y: e.clientY, a: this.angle(e) };
      },
      drag: (e) => {
        if (!this.from) return;
        if (!this.moved && Math.hypot(e.clientX - this.from.x, e.clientY - this.from.y) < 6) return;
        if (!this.moved) {
          this.moved = true;
          try {
            this.stage.setPointerCapture(e.pointerId);
          } catch (x) {}
        }
        const a = this.angle(e);
        let d = a - this.from.a;
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        this.from.a = a;
        this.target += d / 0.7;
      },
      up: () => {
        if (this.from && this.moved) this.target = Math.round(this.target);
        this.from = null;
        setTimeout(() => {
          this.moved = false;
        }, 0);
      },
      toggleFlow: () => this.setState({ still: !still }),
      flowText: still ? 'Let the water flow' : 'Still the water',
      setQ: (e) => this.setState({ q: e.target.value }),
      courses: ['All', 'Micro', 'Macro'].map((name) => ({
        name,
        on: course === name,
        bg: course === name ? '#A9B5FF' : '#131524',
        ink: course === name ? '#0C0D16' : '#E8E9F5',
        edge: course === name ? '#A9B5FF' : '#6B72A8',
        go: () => {
          this.pos = this.target = 0;
          this.dirty = true;
          this.setState({ course: name, front: 0 });
        },
      })),
      listTitle: s ? 'Results' : 'Most used',
      listNote: rows.length ? '' : s ? 'No topic matches. Try a shorter word.' : 'Topics you open or pin will show up here.',
      rows: rows.map((t) => {
        const on = pins.includes(t.id);
        return {
          name: t.name,
          meta: t.unit,
          go: () => this.goTo(L.indexOf(t), n),
          pinned: on,
          pinFill: on ? '#D3A6FF' : 'none',
          pinLabel: (on ? 'Unpin ' : 'Pin ') + t.name,
          pin: () => {
            const next = on ? pins.filter((p) => p !== t.id) : [...pins, t.id];
            this.setState({ pins: next });
            update({ pins: next });
          },
        };
      }),
    };
  }
  angle(e) {
    const r = this.stage.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height * 0.45, e.clientX - r.left - r.width / 2);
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
          <main style={{ display: 'flex', flexWrap: 'wrap' }}>
            <section aria-label="Topic spiral" style={{ flex: '999 1 620px', minWidth: '0', position: 'relative' }}>
              <div
                ref={v.stageRef}
                onPointerDown={v.down}
                onPointerMove={v.drag}
                onPointerUp={v.up}
                onPointerCancel={v.up}
                onKeyDown={v.keys}
                style={{
                  position: 'relative',
                  height: 'max(540px, calc(100vh - 175px))',
                  overflow: 'hidden',
                  touchAction: 'none',
                  cursor: 'grab',
                  userSelect: 'none',
                }}
              >
                <canvas
                  ref={v.waterRef}
                  aria-hidden="true"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                ></canvas>
                <div style={{ position: 'absolute', left: 'var(--side)', top: '24px', zIndex: 200, pointerEvents: 'none' }}>
                  <div style={{ pointerEvents: 'auto', width: 'fit-content' }}>
                    <ViewTabs group="explore" here="spiral" />
                  </div>
                  <h1
                    className="roomy"
                    style={{
                      margin: '18px 0 0',
                      maxWidth: '290px',
                      fontFamily: 'Gabarito, sans-serif',
                      fontWeight: '700',
                      fontSize: '40px',
                      lineHeight: '1.05',
                    }}
                  >
                    Every topic, in one current
                  </h1>
                  <p className="roomy" style={{ margin: '8px 0 0', maxWidth: '220px', color: '#B4B8D6' }}>
                    Scroll or drag to let topics flow past.
                  </p>
                </div>
                {v.cards.map((c, i1) => (
                  <Fragment key={i1}>
                    <button
                      data-i={c.i}
                      onClick={c.go}
                      tabIndex={c.tab}
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '45%',
                        width: '190px',
                        height: '78px',
                        margin: '-39px 0 0 -95px',
                        boxSizing: 'border-box',
                        padding: '8px 16px',
                        border: `1.5px solid ${c.edge}`,
                        borderRadius: c.br,
                        background: c.bg,
                        color: c.ink,
                        fontSize: '16px',
                        fontWeight: '600',
                        lineHeight: '1.2',
                        textAlign: 'center',
                        willChange: 'transform',
                        transform: c.tf,
                        opacity: c.op,
                        zIndex: c.z,
                        pointerEvents: c.pe,
                      }}
                    >
                      <span style={{ opacity: c.lo }}>{c.name}</span>
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', padding: '18px var(--side) 28px' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={v.prev}
                    aria-label="Previous topic"
                    style={{
                      width: '48px',
                      height: '48px',
                      border: '1.5px solid #6B72A8',
                      borderRadius: '50%',
                      background: '#191B2E',
                      color: '#E8E9F5',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
                      <path
                        d="M12.5 4L6.5 10L12.5 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </button>
                  <button
                    onClick={v.next}
                    aria-label="Next topic"
                    style={{
                      width: '48px',
                      height: '48px',
                      border: '1.5px solid #6B72A8',
                      borderRadius: '50%',
                      background: '#191B2E',
                      color: '#E8E9F5',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
                      <path
                        d="M7.5 4L13.5 10L7.5 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </button>
                </div>
                <div aria-live="polite" style={{ flex: '1 1 240px', minWidth: '0' }}>
                  <strong
                    style={{
                      display: 'block',
                      fontFamily: 'Gabarito, sans-serif',
                      fontSize: '26px',
                      fontWeight: '700',
                      lineHeight: '1.15',
                    }}
                  >
                    {v.front.name}
                  </strong>
                  <span style={{ color: '#B4B8D6' }}>{v.front.unit}</span>
                </div>
                <a
                  href={v.front.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '48px',
                    padding: '0 24px',
                    borderRadius: '24px',
                    background: '#A9B5FF',
                    color: '#0C0D16',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                >
                  Open topic
                </a>
                <button
                  onClick={v.toggleFlow}
                  aria-pressed={v.still}
                  style={{
                    minHeight: '48px',
                    padding: '0 4px',
                    border: '0',
                    background: 'transparent',
                    color: '#E8E9F5',
                    fontSize: '15px',
                    fontWeight: '600',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                  }}
                >
                  {v.flowText}
                </button>
              </div>
            </section>
            <aside
              aria-label="Find a topic"
              style={{ flex: '1 1 330px', minWidth: '0', boxSizing: 'border-box', padding: '28px var(--side) 32px', background: '#131524' }}
            >
              <label htmlFor="find" style={{ display: 'block', fontWeight: '600' }}>
                Find a topic
              </label>
              <input
                id="find"
                type="search"
                value={v.q}
                onChange={v.setQ}
                placeholder="Elasticity, GDP, monopoly…"
                autoComplete="off"
                style={{
                  display: 'block',
                  width: '100%',
                  boxSizing: 'border-box',
                  minHeight: '48px',
                  marginTop: '8px',
                  padding: '0 16px',
                  border: '1.5px solid #6B72A8',
                  borderRadius: '12px',
                  background: '#0C0D16',
                  color: '#E8E9F5',
                  font: 'inherit',
                }}
              />
              <div role="group" aria-label="Course" style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                {v.courses.map((c, i1) => (
                  <Fragment key={i1}>
                    <button
                      onClick={c.go}
                      aria-pressed={c.on}
                      style={{
                        flex: '1',
                        minHeight: '44px',
                        border: `1.5px solid ${c.edge}`,
                        borderRadius: '22px',
                        background: c.bg,
                        color: c.ink,
                        fontSize: '15px',
                        fontWeight: '600',
                      }}
                    >
                      {c.name}
                    </button>
                  </Fragment>
                ))}
              </div>
              <h2 style={{ margin: '28px 0 6px', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '24px' }}>
                {v.listTitle}
              </h2>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                {v.rows.map((r, i1) => (
                  <Fragment key={i1}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid #2B2F52' }}>
                      <button
                        onClick={r.go}
                        style={{
                          flex: '1',
                          minWidth: '0',
                          minHeight: '68px',
                          padding: '10px 0',
                          border: '0',
                          background: 'transparent',
                          color: '#E8E9F5',
                          textAlign: 'left',
                          fontSize: '16px',
                          lineHeight: '1.3',
                        }}
                      >
                        <strong style={{ display: 'block', fontWeight: '600' }}>{r.name}</strong>
                        <span style={{ display: 'block', fontSize: '14px', color: '#B4B8D6' }}>{r.meta}</span>
                      </button>
                      <button
                        onClick={r.pin}
                        aria-pressed={r.pinned}
                        aria-label={r.pinLabel}
                        style={{
                          flex: 'none',
                          width: '44px',
                          height: '44px',
                          border: '0',
                          background: 'transparent',
                          color: '#D3A6FF',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
                          <path
                            d="M6 3H16V19L11 15L6 19Z"
                            fill={r.pinFill}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </button>
                    </li>
                  </Fragment>
                ))}
              </ul>
              <p style={{ margin: '14px 0 0', color: '#B4B8D6', fontSize: '14px' }}>{v.listNote}</p>
            </aside>
          </main>
        </div>
      </>
    );
  }
}
