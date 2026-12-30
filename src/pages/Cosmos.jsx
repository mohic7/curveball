import { Component, Fragment } from 'react';
import Figure from '../components/Figure.jsx';
import { graphByKey, graphsFor, links, sectionById, units } from '../lib/course.js';
import { getState, newId, update } from '../lib/store.js';
import ViewTabs from '../components/ViewTabs.jsx';

export default class Cosmos extends Component {
  constructor(props) {
    super(props);
    this.stageRef = (el) => {
      this.stage = el;
    };
    this.skyRef = (el) => {
      this.sky = el;
    };
    this.build();
    this.cam = { x: 0, y: 0, z: 0, d: 1480, yaw: -0.35, pitch: 0.28, flat: 0 };
    this.aim = { ...this.cam };
    this.state = {
      sel: 'all',
      flat: false,
      still: false,
      draft: '',
      ideas: getState().ideas.filter((d) => this.by[d.of]),
    };
    if (this.by[props.id]) this.start = props.id;
  }
  build() {
    // Where each galaxy sits: Micro on the left, Macro on the right.
    const at = [
      [-660, -300, 80],
      [-250, -330, -260],
      [-690, 20, -200],
      [-270, 10, 230],
      [-640, 330, 180],
      [-230, 340, -140],
      [250, -330, 200],
      [660, -290, -180],
      [270, 10, -240],
      [690, 30, 190],
      [250, 340, 20],
      [650, 340, -120],
    ];
    this.links = links;
    this.nodes = [];
    this.by = {};
    units.forEach((unit, u) => {
      const [x, y, z] = at[u],
        c = unit.course,
        ts = unit.sections,
        n = ts.length;
      const un = { id: 'u' + u, kind: 'unit', c, u, name: unit.name, text: unit.blurb, x, y, z, where: `${c}, Unit ${unit.n}` };
      this.nodes.push(un);
      this.by[un.id] = un;
      ts.forEach((t, j) => {
        const a = -Math.PI / 2 + ((j + (n % 2 ? 0 : 0.5)) / n) * Math.PI * 2;
        const node = {
          id: t.id,
          kind: 'topic',
          c,
          u,
          a,
          name: t.name,
          text: t.idea,
          x: x + Math.cos(a) * (118 + 9 * n),
          y: y + Math.sin(a) * (94 + 7 * n),
          z: z + (j % 2 ? 85 : -85),
          where: `${t.where}, section ${t.n}`,
        };
        this.nodes.push(node);
        this.by[t.id] = node;
      });
    });
    const r = (i, k) => {
      const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    this.dust = Array.from({ length: 1500 }, (_, i) => {
      if (i < 1150) {
        const c = this.by['u' + (i % 12)],
          R = 190 * Math.pow(r(i, 1), 0.75),
          A = r(i, 2) * 6.283 + R * 0.018,
          h = (r(i, 3) - 0.5) * (170 - R * 0.7);
        return {
          cx: c.x,
          cy: c.y,
          cz: c.z,
          R,
          A,
          h,
          w: 0.32 * (1 - R / 260),
          s: 0.7 + r(i, 4) * 1.7,
          k: c.c === 'Micro' ? 0 : 1,
          b: 0.35 + r(i, 5) * 0.65,
        };
      }
      const R = 200 + 1500 * r(i, 1),
        A = r(i, 2) * 6.283;
      return { cx: 0, cy: 0, cz: 0, R, A, h: (r(i, 3) - 0.5) * 1300, w: 0.012, s: 0.6 + r(i, 4) * 1.3, k: 2, b: 0.2 + r(i, 5) * 0.5 };
    });
  }
  // Graphs only appear around the topic you are looking at, so the sky stays quiet.
  graphNodes(sel) {
    const of = sel.startsWith('g:') ? sel.split('@')[1] : sel;
    const p = this.by[of];
    if (!p || p.kind !== 'topic') return [];
    const list = graphsFor(of);
    const near = [...list.filter((g) => g.must), ...list.filter((g) => !g.must)].slice(0, 6);
    const picked = sel.startsWith('g:') && list.find((g) => sel === `g:${g.key}@${of}`);
    if (picked && !near.includes(picked)) near[near.length - 1] = picked;
    return near.map((g, i) => {
      const a = p.a + (i - (near.length - 1) / 2) * 0.62;
      return {
        id: `g:${g.key}@${of}`,
        kind: 'graph',
        key: g.key,
        of,
        c: p.c,
        u: p.u,
        name: g.name,
        text: g.see,
        where: 'Graph',
        x: p.x + Math.cos(a) * 175,
        y: p.y + Math.sin(a) * 135,
        z: p.z * (i % 2 ? 0.6 : 1.3),
      };
    });
  }
  all(sel = this.state.sel) {
    const seen = {};
    const graphs = this.graphNodes(sel);
    const far = graphs.length ? 1.55 : 1;
    return [
      ...this.nodes,
      ...graphs,
      ...this.state.ideas.map((d) => {
        const p = this.by[d.of],
          k = (seen[d.of] = (seen[d.of] || 0) + 1),
          a = p.a + (k % 2 ? 1 : -1) * Math.floor(k / 2) * 0.42 + (k > 1 ? 0 : 0.0);
        return {
          ...d,
          kind: 'idea',
          c: p.c,
          u: p.u,
          x: p.x + Math.cos(a) * 185 * (graphs[0]?.of === d.of ? far : 1),
          y: p.y + Math.sin(a) * 130 * (graphs[0]?.of === d.of ? far : 1),
          z: p.z * 1.05,
          where: 'Your idea',
          text: 'Branched from ' + p.name + '.',
        };
      }),
    ];
  }
  find(id) {
    return this.all(id).find((n) => n.id === id);
  }
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.mqOn = () => this.setState({ still: this.mq.matches });
    this.mq.addEventListener('change', this.mqOn);
    if (this.mq.matches) this.mqOn();
    this.wheel = (e) => {
      e.preventDefault();
      this.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.004));
    };
    this.stage.addEventListener('wheel', this.wheel, { passive: false });
    this.t = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.frame(dt);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    if (this.start) this.go(this.start);
  }
  componentDidUpdate(before) {
    if (before.id !== this.props.id && this.by[this.props.id]) this.go(this.props.id);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    if (this.mq) this.mq.removeEventListener('change', this.mqOn);
    if (this.stage && this.wheel) this.stage.removeEventListener('wheel', this.wheel);
  }
  zoom(f) {
    this.aim.d = Math.max(420, Math.min(2300, this.aim.d * f));
  }
  go(id) {
    const n = this.find(id);
    if (!n) return;
    const c = n.kind === 'unit' ? n : this.by['u' + n.u];
    Object.assign(this.aim, { x: c.x + (n.x - c.x) * 0.75, y: c.y + (n.y - c.y) * 0.75, z: c.z, d: n.kind === 'unit' ? 720 : 660 });
    this.setState({ sel: id, draft: '' });
  }
  frame(dt) {
    if (!this.stage || !this.sky) return;
    const { still, flat, sel } = this.state,
      c = this.cam,
      a = this.aim,
      e = still ? 1 : 1 - Math.exp(-dt * 4.2);
    if (!still && !this.grab && sel === 'all' && !flat && !this.touched) a.yaw += dt * 0.022;
    if (!still) this.t += dt;
    const near = ((((a.yaw - c.yaw + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
    c.yaw += near * e;
    for (const k of ['x', 'y', 'z', 'd', 'pitch']) c[k] += (a[k] - c[k]) * e;
    c.flat += ((flat ? 1 : 0) - c.flat) * e;
    const w = this.stage.clientWidth,
      h = this.stage.clientHeight;
    if (!w) return;
    const key = [w, h, sel, flat, this.state.ideas.length, c.x, c.y, c.d, c.yaw, c.pitch, c.flat]
      .map((v) => (typeof v === 'number' ? v.toFixed(3) : v))
      .join();
    if (still && key === this.key) return;
    this.key = key;
    this.paint(w, h);
  }
  paint(w, h) {
    const c = this.cam,
      F = 760,
      m = 1 - c.flat,
      yaw = c.yaw * m,
      pit = c.pitch * m,
      cy = Math.cos(yaw),
      sy = Math.sin(yaw),
      cp = Math.cos(pit),
      sp = Math.sin(pit),
      X0 = w / 2,
      Y0 = h * 0.57,
      fit = Math.min(1.2, w / (this.state.sel === 'all' ? 1060 : 720), h / (this.state.sel === 'all' ? 830 : 700));
    const P = (x, y, z) => {
      x -= c.x;
      y -= c.y;
      z = (z - c.z) * m;
      const a = x * cy - z * sy,
        b = x * sy + z * cy,
        q = y * cp - b * sp,
        r = y * sp + b * cp + c.d;
      if (r < 60) return null;
      const s = (F / r) * fit;
      return [X0 + a * s, Y0 + q * s, s, r];
    };
    const S = this.sky,
      R = Math.min(2, window.devicePixelRatio || 1);
    if (S.width !== Math.round(w * R) || S.height !== Math.round(h * R)) {
      S.width = Math.round(w * R);
      S.height = Math.round(h * R);
    }
    const g = S.getContext('2d');
    g.setTransform(R, 0, 0, R, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    g.clearRect(0, 0, w, h);
    const { sel } = this.state,
      N = this.all(),
      cur = N.find((n) => n.id === sel),
      au = cur ? cur.u : -1,
      pos = {};
    for (const n of N) pos[n.id] = P(n.x, n.y, n.z);
    g.globalCompositeOperation = 'lighter';
    this.nodes.forEach((n) => {
      if (n.kind !== 'unit') return;
      const p = pos[n.id];
      if (!p) return;
      const r = 230 * p[2],
        G = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], r),
        k = n.c === 'Micro' ? '70,110,255' : '150,80,255',
        o = au < 0 || au === n.u ? 0.3 : 0.08;
      G.addColorStop(0, `rgba(${k},${o})`);
      G.addColorStop(1, `rgba(${k},0)`);
      g.fillStyle = G;
      g.fillRect(p[0] - r, p[1] - r, r * 2, r * 2);
    });
    const col = ['#86A8FF', '#C08CFF', '#AEB6E8'];
    for (const d of this.dust) {
      const A = d.A + this.t * d.w,
        p = P(d.cx + Math.cos(A) * d.R, d.cy + d.h * 0.45 + Math.sin(A) * d.R * 0.62, d.cz + Math.sin(A) * d.R * 0.7 + d.h * 0.4);
      if (!p || p[0] < -4 || p[1] < -4 || p[0] > w + 4 || p[1] > h + 4) continue;
      const s = Math.min(3.4, d.s * (0.55 + p[2]));
      g.globalAlpha = d.b * Math.min(1, 0.45 + p[2] * 0.7);
      g.fillStyle = col[d.k];
      g.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
    }
    g.globalCompositeOperation = 'source-over';
    const line = (a, b, k, o, lw, bend) => {
      if (!a || !b || !o) return;
      g.globalAlpha = o;
      g.strokeStyle = k;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(a[0], a[1]);
      const mx = (a[0] + b[0]) / 2,
        my = (a[1] + b[1]) / 2;
      g.quadraticCurveTo(mx + (b[1] - a[1]) * bend, my - (b[0] - a[0]) * bend, b[0], b[1]);
      g.stroke();
    };
    for (const n of N) {
      if (n.kind === 'topic') line(pos['u' + n.u], pos[n.id], n.c === 'Micro' ? '#7DA6FF' : '#C79BFF', au === n.u ? 0.7 : 0, 1.8, 0.1);
      if (n.kind === 'graph') line(pos[n.of], pos[n.id], '#8FE3F5', sel === n.of || sel === n.id ? 0.75 : 0.3, 1.8, 0.1);
      if (n.kind === 'idea') line(pos[n.of], pos[n.id], '#F3B4E2', au === n.u ? 0.8 : 0, 1.8, -0.14);
    }
    if (cur?.kind === 'graph') for (const id of [graphByKey[cur.key].home, ...graphByKey[cur.key].also]) if (id !== cur.of) line(pos[sel], pos[id], '#FFFFFF', 0.85, 1.8, 0.14);
    for (const [a, b] of this.links) {
      const on = sel === a || sel === b;
      line(pos[a], pos[b], on ? '#FFFFFF' : '#8E96D6', on ? 0.85 : 0, 1.8, 0.18);
    }
    for (const n of N) {
      const p = pos[n.id];
      if (!p || (n.kind === 'idea' && au !== n.u)) continue;
      const r = Math.max(2, (n.kind === 'unit' ? 11 : n.kind === 'topic' ? 6.5 : 5.5) * p[2]);
      const lit = au === n.u || (n.kind === 'unit' && au < 0);
      g.globalAlpha = lit ? 1 : au < 0 ? 0.55 : 0.18;
      g.fillStyle = n.kind === 'idea' ? '#F3B4E2' : n.kind === 'unit' ? '#FFFFFF' : n.c === 'Micro' ? '#A9C2FF' : '#DDBDFF';
      g.beginPath();
      if (n.kind === 'graph') {
        g.fillStyle = '#8FE3F5';
        g.rect(p[0] - r, p[1] - r, r * 2, r * 2);
      } else g.arc(p[0], p[1], r, 0, 6.3);
      g.fill();
      g.globalAlpha = lit ? 0.13 : 0;
      g.beginPath();
      g.arc(p[0], p[1], r * 2.4, 0, 6.3);
      g.fill();
      g.globalAlpha = 1;
      if (n.id === sel) {
        g.strokeStyle = '#FFFFFF';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(p[0], p[1], r + 7, 0, 6.3);
        g.stroke();
      }
    }
    g.globalAlpha = 1;
    this.spots = pos;
    const taken = [],
      rank = (id) => (id === sel ? -1e6 : id.startsWith('g:') ? -1e5 : pos[id] ? pos[id][3] : 1e6);
    [...this.stage.querySelectorAll('[data-n]')]
      .sort((a, b) => rank(a.dataset.n) - rank(b.dataset.n))
      .forEach((el) => {
        const id = el.dataset.n,
          n = N.find((v) => v.id === id),
          p = pos[id];
        let show =
          n &&
          p &&
          (n.kind === 'unit' ? au < 0 || au === n.u || (c.flat > 0.5 && c.d > 1000) : au === n.u) &&
          p[0] > 10 &&
          p[0] < w - 10 &&
          p[1] > 150 &&
          p[1] < h - 130;
        if (show) {
          const L = n.name.length * 8.4,
            W = Math.min(190, L + 24) / 2,
            H = L > 166 ? 48 : 30,
            y = p[1] + 9 * p[2] + 10;
          if (taken.some((t) => Math.abs(t[0] - p[0]) < t[2] + W && y < t[1] + t[3] && t[1] < y + H)) show = false;
          else taken.push([p[0], y, W, H]);
        }
        el.style.visibility = show ? 'visible' : 'hidden';
        const half = show ? el.offsetWidth / 2 + 4 : 0;
        if (show) {
          el.style.transform = `translate(${Math.max(half, Math.min(w - half, p[0])).toFixed(1)}px, ${(p[1] + 9 * p[2] + 3).toFixed(1)}px) translateX(-50%)`;
          el.style.zIndex = Math.round(3000 - p[3]);
        }
      });
  }
  add() {
    const { draft, sel, ideas } = this.state,
      n = this.find(sel),
      t = draft.trim();
    if (!t || !n || n.kind === 'unit' || n.kind === 'graph') return;
    this.saveIdeas([...ideas, { id: newId(), name: t, of: n.kind === 'idea' ? n.of : n.id }], { draft: '' });
  }
  saveIdeas(ideas, more = {}) {
    this.setState({ ideas, ...more });
    update({ ideas });
  }
  renderVals() {
    const { sel, flat, still, draft, ideas } = this.state,
      N = this.all(),
      n = N.find((v) => v.id === sel),
      of = n && (n.kind === 'idea' ? n.of : n.id);
    let links = [];
    if (n && n.kind === 'topic')
      links = this.links
        .filter((l) => l[0] === sel || l[1] === sel)
        .map((l) => {
          const o = l[0] === sel ? l[1] : l[0];
          return { name: this.by[o].name, why: l[2], go: () => this.go(o) };
        });
    else if (n && n.kind === 'unit')
      links = this.nodes.filter((v) => v.kind === 'topic' && v.u === n.u).map((v) => ({ name: v.name, why: '', go: () => this.go(v.id) }));
    else if (n && n.kind === 'graph') {
      const g = graphByKey[n.key];
      links = [g.home, ...g.also].map((id) => ({ name: this.by[id].name, why: sectionById[id].where, go: () => this.go(id) }));
    }
    const info = n || {};
    return {
      stageRef: this.stageRef,
      skyRef: this.skyRef,
      flat,
      still,
      draft,
      picked: !!n,
      title: n ? (n.kind === 'unit' ? n.name : this.by['u' + n.u].name) : 'Fly through the ideas',
      hint: n ? 'Stars are topics. Squares are graphs. Choose one to follow it.' : 'Blue is Micro, purple is Macro. Choose a galaxy to fly in.',
      nodes: N.map((v) => ({
        id: v.id,
        name: v.name,
        go: () => {
          if (!this.moved) this.go(v.id);
        },
        size: v.kind === 'unit' ? '17px' : '15px',
        weight: v.kind === 'unit' ? 700 : 600,
        glow: v.id === sel ? 'none' : '0 0 4px #07080F, 0 0 8px #07080F, 0 1px 12px #07080F',
        bg: v.id === sel ? '#A9B5FF' : 'transparent',
        ink: v.id === sel ? '#0C0D16' : v.kind === 'graph' ? '#BDEFFA' : v.kind === 'idea' ? '#F8CDEB' : '#F2F2FC',
      })),
      graphs: n?.kind === 'topic' ? graphsFor(sel).map((g) => ({ name: g.name, go: () => this.go(`g:${g.key}@${sel}`) })) : [],
      sel: {
        ...info,
        isGraph: n?.kind === 'graph',
        isTopic: !!n && n.kind === 'topic',
        hasLinks: links.length > 0,
        linkTitle: n?.kind === 'unit' ? 'Stars in this galaxy' : n?.kind === 'graph' ? 'Topics that use it' : 'Connected to',
        canAdd: !!n && n.kind !== 'unit' && n.kind !== 'graph',
      },
      links,
      mine: ideas
        .filter((d) => d.of === of)
        .map((d) => ({
          name: d.name,
          label: 'Remove ' + d.name,
          remove: () =>
            this.saveIdeas(
              ideas.filter((v) => v.id !== d.id),
              { sel: sel === d.id ? d.of : sel },
            ),
        })),
      setDraft: (e) => this.setState({ draft: e.target.value }),
      enter: (e) => {
        if (e.key === 'Enter') this.add();
      },
      add: () => this.add(),
      home: () => {
        Object.assign(this.aim, { x: 0, y: 0, z: 0, d: 1480 });
        this.setState({ sel: 'all' });
      },
      toggleFlat: () => {
        if (!flat && !n) Object.assign(this.aim, { d: 1480 });
        this.setState({ flat: !flat });
      },
      flatText: flat ? 'Back to 3D' : 'Flatten to 2D',
      zoomIn: () => this.zoom(0.78),
      zoomOut: () => this.zoom(1.28),
      toggleStill: () => this.setState({ still: !still }),
      stillText: still ? 'Let it drift' : 'Hold still',
      down: (e) => {
        this.moved = false;
        this.touched = true;
        this.grab = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY };
      },
      move: (e) => {
        const d = this.grab;
        if (!d) return;
        if (!this.moved) {
          if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
          this.moved = true;
          try {
            this.stage.setPointerCapture(e.pointerId);
          } catch (x) {}
        }
        const dx = e.clientX - d.x,
          dy = e.clientY - d.y;
        d.x = e.clientX;
        d.y = e.clientY;
        if (flat) {
          const k = this.cam.d / 760;
          this.aim.x -= dx * k;
          this.aim.y -= dy * k;
        } else {
          this.aim.yaw -= dx * 0.006;
          this.aim.pitch = Math.max(-1.2, Math.min(1.2, this.aim.pitch - dy * 0.005));
        }
      },
      up: (e) => {
        if (this.grab && !this.moved && e.type === 'pointerup' && e.target === this.sky && this.spots) {
          const r = this.stage.getBoundingClientRect(),
            x = e.clientX - r.left,
            y = e.clientY - r.top;
          let best = null,
            bd = 26;
          for (const id in this.spots) {
            const p = this.spots[id];
            if (p) {
              const q = Math.hypot(p[0] - x, p[1] - y);
              if (q < bd) {
                bd = q;
                best = id;
              }
            }
          }
          if (best) this.go(best);
        }
        this.grab = null;
        setTimeout(() => {
          this.moved = false;
        }, 0);
      },
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          style={{
            boxSizing: 'border-box',
            background: '#07080F',
            color: '#E8E9F5',
            fontFamily: 'var(--text)',
            fontSize: '16px',
            lineHeight: '1.45',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <main style={{ flex: '1', display: 'flex', flexWrap: 'wrap' }}>
            <section
              aria-label="Idea cosmos"
              style={{
                flex: '999 1 620px',
                minWidth: '0',
                position: 'relative',
                minHeight: 'max(560px, calc(100vh - 71px))',
                overflow: 'hidden',
              }}
            >
              <div
                ref={v.stageRef}
                onPointerDown={v.down}
                onPointerMove={v.move}
                onPointerUp={v.up}
                onPointerCancel={v.up}
                style={{ position: 'absolute', inset: '0', touchAction: 'none', cursor: 'grab', userSelect: 'none' }}
              >
                <canvas
                  ref={v.skyRef}
                  aria-hidden="true"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                ></canvas>
                {v.nodes.map((n, i1) => (
                  <Fragment key={i1}>
                    <button
                      data-n={n.id}
                      onClick={n.go}
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        minHeight: '44px',
                        maxWidth: '190px',
                        padding: '6px 12px',
                        border: '0',
                        borderRadius: '22px',
                        background: n.bg,
                        color: n.ink,
                        fontSize: n.size,
                        fontWeight: n.weight,
                        lineHeight: '1.2',
                        textAlign: 'center',
                        textShadow: n.glow,
                        willChange: 'transform',
                        visibility: 'hidden',
                      }}
                    >
                      {n.name}
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ position: 'absolute', left: 'var(--side)', right: 'var(--side)', top: '24px', pointerEvents: 'none' }}>
                <div style={{ pointerEvents: 'auto', width: 'fit-content', maxWidth: '100%' }}>
                  <ViewTabs group="explore" here="cosmos" />
                </div>
                <h1
                  style={{
                    margin: '18px 0 0',
                    fontFamily: 'var(--display)',
                    fontWeight: 'var(--heavy)',
                    fontSize: '38px',
                    lineHeight: '1.05',
                  }}
                >
                  {v.title}
                </h1>
                <p style={{ margin: '6px 0 0', color: '#C2C6E2' }}>{v.hint}</p>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: '40px',
                  right: '40px',
                  bottom: '26px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '10px',
                  pointerEvents: 'none',
                }}
              >
                {v.picked && (
                  <>
                    <button
                      onClick={v.home}
                      style={{
                        pointerEvents: 'auto',
                        minHeight: '48px',
                        padding: '0 20px',
                        border: '0',
                        borderRadius: '24px',
                        background: '#A9B5FF',
                        color: '#0C0D16',
                        fontSize: '16px',
                        fontWeight: '700',
                      }}
                    >
                      Whole cosmos
                    </button>
                  </>
                )}
                <button
                  onClick={v.toggleFlat}
                  aria-pressed={v.flat}
                  style={{
                    pointerEvents: 'auto',
                    minHeight: '48px',
                    padding: '0 20px',
                    border: '1.5px solid #6B72A8',
                    borderRadius: '24px',
                    background: '#131524',
                    color: '#E8E9F5',
                    fontSize: '16px',
                    fontWeight: '600',
                  }}
                >
                  {v.flatText}
                </button>
                <button
                  onClick={v.zoomIn}
                  aria-label="Zoom in"
                  style={{
                    pointerEvents: 'auto',
                    width: '48px',
                    height: '48px',
                    border: '1.5px solid #6B72A8',
                    borderRadius: '50%',
                    background: '#131524',
                    color: '#E8E9F5',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
                    <path d="M9 2V16M2 9H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"></path>
                  </svg>
                </button>
                <button
                  onClick={v.zoomOut}
                  aria-label="Zoom out"
                  style={{
                    pointerEvents: 'auto',
                    width: '48px',
                    height: '48px',
                    border: '1.5px solid #6B72A8',
                    borderRadius: '50%',
                    background: '#131524',
                    color: '#E8E9F5',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
                    <path d="M2 9H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"></path>
                  </svg>
                </button>
                <button
                  onClick={v.toggleStill}
                  aria-pressed={v.still}
                  style={{
                    pointerEvents: 'auto',
                    minHeight: '48px',
                    padding: '0 8px',
                    border: '0',
                    background: 'transparent',
                    color: '#E8E9F5',
                    fontSize: '15px',
                    fontWeight: '600',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                  }}
                >
                  {v.stillText}
                </button>
              </div>
            </section>
            {v.picked && (
              <>
                <aside
                  aria-label="Selected idea"
                  style={{
                    flex: '1 1 340px',
                    minWidth: '0',
                    boxSizing: 'border-box',
                    padding: '28px var(--side) 32px',
                    background: '#131524',
                  }}
                >
                  <div aria-live="polite">
                    <p style={{ margin: '0', color: '#B4B8D6' }}>{v.sel.where}</p>
                    <h2
                      style={{
                        margin: '4px 0 0',
                        fontFamily: 'var(--display)',
                        fontWeight: 'var(--heavy)',
                        fontSize: '30px',
                        lineHeight: '1.1',
                      }}
                    >
                      {v.sel.name}
                    </h2>
                    <p style={{ margin: '10px 0 0', fontSize: '17px' }}>{v.sel.text}</p>
                  </div>
                  {v.sel.isTopic && (
                    <>
                      <a
                        href={`#/study/${v.sel.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          minHeight: '48px',
                          marginTop: '16px',
                          padding: '0 22px',
                          borderRadius: '24px',
                          background: '#A9B5FF',
                          color: '#0C0D16',
                          fontWeight: '700',
                          textDecoration: 'none',
                        }}
                      >
                        Read the notes
                      </a>
                    </>
                  )}
                  {v.sel.isGraph && (
                    <>
                      <div style={{ marginTop: '16px' }}>
                        <Figure name={v.sel.key} />
                      </div>
                      <a className="button link-button" href={`#/graph-library/${v.sel.key}`}>
                        Draw it step by step
                      </a>
                    </>
                  )}
                  {v.graphs.length > 0 && (
                    <>
                      <h3 style={{ margin: '28px 0 4px', fontSize: '21px' }}>Graphs</h3>
                      <ul className="plain">
                        {v.graphs.map((k) => (
                          <li key={k.name}>
                            <button className="link" onClick={k.go}>
                              {k.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {v.sel.hasLinks && (
                    <>
                      <h3 style={{ margin: '28px 0 4px', fontFamily: 'var(--display)', fontWeight: 'var(--heavy)', fontSize: '21px' }}>
                        {v.sel.linkTitle}
                      </h3>
                      <ul style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                        {v.links.map((k, i1) => (
                          <Fragment key={i1}>
                            <li style={{ borderBottom: '1px solid #2B2F52' }}>
                              <button
                                onClick={k.go}
                                style={{
                                  width: '100%',
                                  minHeight: '56px',
                                  padding: '12px 0',
                                  border: '0',
                                  background: 'transparent',
                                  color: '#E8E9F5',
                                  textAlign: 'left',
                                  fontSize: '16px',
                                  lineHeight: '1.35',
                                }}
                              >
                                <strong style={{ display: 'block', fontWeight: '600', color: '#C9CFFF' }}>{k.name}</strong>
                                {k.why}
                              </button>
                            </li>
                          </Fragment>
                        ))}
                      </ul>
                    </>
                  )}
                  {v.sel.canAdd && (
                    <>
                      <h3 style={{ margin: '28px 0 8px', fontFamily: 'var(--display)', fontWeight: 'var(--heavy)', fontSize: '21px' }}>
                        Your ideas
                      </h3>
                      {v.mine.map((m, i1) => (
                        <Fragment key={i1}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #2B2F52' }}>
                            <span style={{ flex: '1', minWidth: '0', padding: '10px 0', overflowWrap: 'anywhere' }}>{m.name}</span>
                            <button
                              onClick={m.remove}
                              aria-label={m.label}
                              style={{
                                minHeight: '44px',
                                padding: '0 4px',
                                border: '0',
                                background: 'transparent',
                                color: '#D3A6FF',
                                fontSize: '15px',
                                fontWeight: '600',
                                textDecoration: 'underline',
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        </Fragment>
                      ))}
                      <label htmlFor="idea" style={{ display: 'block', marginTop: '12px', fontWeight: '600' }}>
                        Branch a new idea from here
                      </label>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                        <input
                          id="idea"
                          value={v.draft}
                          onChange={v.setDraft}
                          onKeyDown={v.enter}
                          maxLength="60"
                          placeholder="An example, a question…"
                          autoComplete="off"
                          style={{
                            flex: '1',
                            minWidth: '0',
                            minHeight: '48px',
                            boxSizing: 'border-box',
                            padding: '0 14px',
                            border: '1.5px solid #6B72A8',
                            borderRadius: '12px',
                            background: '#0C0D16',
                            color: '#E8E9F5',
                            font: 'inherit',
                          }}
                        />
                        <button
                          onClick={v.add}
                          style={{
                            minHeight: '48px',
                            padding: '0 18px',
                            border: '0',
                            borderRadius: '12px',
                            background: '#A9B5FF',
                            color: '#0C0D16',
                            fontSize: '16px',
                            fontWeight: '700',
                          }}
                        >
                          Add
                        </button>
                      </div>
                    </>
                  )}
                </aside>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
