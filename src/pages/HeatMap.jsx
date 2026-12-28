import { Component, Fragment } from 'react';
import ViewTabs from '../components/ViewTabs.jsx';

export default class HeatMap extends Component {
  constructor(props) {
    super(props);
    this.state = { p: 38, q: 34, ridge: false };
    this.mapRef = (el) => {
      if (el && el !== this.el) {
        this.el = el;
        this.paint(el);
      }
    };
  }
  profit(p, q) {
    return p * q - (300 + 10 * q + 0.2 * q * q);
  }
  paint(el) {
    const stops = [
        [14, 18, 54],
        [34, 52, 143],
        [90, 66, 204],
        [163, 86, 221],
        [229, 139, 208],
        [255, 225, 240],
      ],
      g = el.getContext('2d'),
      W = el.width,
      H = el.height,
      im = g.createImageData(W, H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const v = this.profit(60 * (1 - y / (H - 1)), (100 * x) / (W - 1)),
          t = v < 0 ? 0.46 * Math.max(0, 1 + v / 2300) : 0.46 + 0.54 * Math.min(1, Math.pow(v / 2700, 0.8));
        const s = t * 5,
          i = Math.min(4, Math.floor(s)),
          f = s - i,
          o = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) im.data[o + c] = stops[i][c] + (stops[i + 1][c] - stops[i][c]) * f;
        im.data[o + 3] = 255;
      }
    g.putImageData(im, 0, 0);
  }
  renderVals() {
    const { p, q, ridge } = this.state,
      X = (v) => 60 + v * 5.6,
      Y = (v) => +(370 - (v * 350) / 60).toFixed(1),
      set = (o) => this.setState(o);
    const v = this.profit(p, q),
      mc = 10 + 0.4 * q,
      best = Math.round((p - 10) / 0.4),
      $ = (n) => '$' + (n / 10).toFixed(2);
    let zero = '';
    for (let k = 6.5; k <= 100; k += 1.5) {
      const z = 300 / k + 10 + 0.2 * k;
      if (z <= 60) zero += (zero ? 'L' : 'M') + X(k).toFixed(1) + ' ' + Y(z);
    }
    const at = (e) => {
      const r = e.currentTarget.getBoundingClientRect(),
        x = ((e.clientX - r.left) / r.width) * 640,
        y = ((e.clientY - r.top) / r.height) * 430;
      set({ q: Math.round(Math.max(0, Math.min(100, (x - 60) / 5.6))), p: Math.round(Math.max(12, Math.min(50, ((370 - y) * 60) / 350))) });
    };
    return {
      mapRef: this.mapRef,
      p,
      q,
      ridge,
      zero,
      zx: X(77),
      zy: Y(26.5) + 26,
      mc: `M${X(0)} ${Y(10)}L${X(100)} ${Y(50)}`,
      row: `M60 ${Y(p)}H620`,
      cx: X(q),
      cy: Y(p),
      money: (v < 0 ? '−$' : '$') + Math.abs(Math.round(v / 10)),
      word: v < 0 ? 'Loss' : 'Profit',
      priceText: $(p),
      mcText: $(mc),
      advice:
        Math.abs(q - best) <= 1
          ? v < 0
            ? 'This is the smallest loss at this price. MR equals MC, but the price is still below average total cost.'
            : 'This is the hottest point on the line. MR equals MC, so no other quantity earns more.'
          : q < best
            ? 'Bake more. The next loaf earns more than it costs.'
            : 'Bake less. The last loaf cost more than it earned.',
      summary: `Heat map of profit by price and quantity. At ${$(p)} and ${q} loaves, profit is ${Math.round(v / 10)} dollars.`,
      setP: (e) => set({ p: +e.target.value }),
      setQ: (e) => set({ q: +e.target.value }),
      hot: () => set({ q: best }),
      toggleRidge: () => set({ ridge: !ridge }),
      ridgeText: ridge ? 'Hide the ridge' : 'Trace every hot spot',
      ridgeNote: ridge
        ? 'Join the hottest quantity at every price and you get the marginal cost curve. That is why MC, above average variable cost, is the firm’s supply curve.'
        : '',
      down: (e) => {
        this.on = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (x) {}
        at(e);
      },
      move: (e) => {
        if (this.on) at(e);
      },
      up: () => {
        this.on = false;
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
            background: '#0C0D16',
            color: '#E8E9F5',
            fontFamily: 'Figtree, system-ui, sans-serif',
            fontSize: '16px',
            lineHeight: '1.45',
          }}
        >
          <main style={{ maxWidth: '1280px', margin: '0 auto', boxSizing: 'border-box', padding: '28px var(--side) 40px' }}>
            <ViewTabs group="graphs" here="heat-map" />
            <h1 style={{ margin: '20px 0 0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '42px', lineHeight: '1.05' }}>
              Where is the profit hottest?
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#B4B8D6', maxWidth: '680px' }}>
              A bakery in a competitive market takes the price as given and only chooses how much to bake. Drag across the map to feel for
              the warm spot.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 44px', marginTop: '22px' }}>
              <section aria-label="Heat map" style={{ flex: '999 1 560px', minWidth: '0' }}>
                <div style={{ position: 'relative', aspectRatio: '640 / 430' }}>
                  <canvas
                    ref={v.mapRef}
                    width="224"
                    height="140"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '9.375%', top: '4.65%', width: '87.5%', height: '81.4%', borderRadius: '10px' }}
                  ></canvas>
                  <svg
                    role="img"
                    aria-label={v.summary}
                    viewBox="0 0 640 430"
                    onPointerDown={v.down}
                    onPointerMove={v.move}
                    onPointerUp={v.up}
                    onPointerCancel={v.up}
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      touchAction: 'none',
                      cursor: 'crosshair',
                      userSelect: 'none',
                    }}
                  >
                    <path d={v.zero} fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="5 6"></path>
                    <text x={v.zx} y={v.zy} fontSize="15" fontWeight="600" fill="#FFFFFF">
                      Break-even
                    </text>
                    {v.ridge && (
                      <>
                        <g>
                          <path d={v.mc} fill="none" stroke="#0C0D16" strokeWidth="8" strokeLinecap="round"></path>
                          <path d={v.mc} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"></path>
                          <text x="552" y="126" fontSize="17" fontWeight="700" textAnchor="end" fill="#FFFFFF">
                            MC = supply
                          </text>
                        </g>
                      </>
                    )}
                    <path d={v.row} fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.5"></path>
                    <circle cx={v.cx} cy={v.cy} r="13" fill="none" stroke="#0C0D16" strokeWidth="7"></circle>
                    <circle cx={v.cx} cy={v.cy} r="13" fill="none" stroke="#FFFFFF" strokeWidth="3.5"></circle>
                    <text x="60" y="394" fontSize="15" fill="#E8E9F5">
                      0
                    </text>
                    <text x="620" y="394" fontSize="15" textAnchor="end" fill="#E8E9F5">
                      100
                    </text>
                    <text x="340" y="414" fontSize="16" fontWeight="600" textAnchor="middle" fill="#E8E9F5">
                      Loaves per day
                    </text>
                    <text x="50" y="34" fontSize="15" textAnchor="end" fill="#E8E9F5">
                      $6
                    </text>
                    <text x="50" y="370" fontSize="15" textAnchor="end" fill="#E8E9F5">
                      $0
                    </text>
                    <text x="26" y="195" fontSize="16" fontWeight="600" textAnchor="middle" fill="#E8E9F5" transform="rotate(-90 26 195)">
                      Market price
                    </text>
                  </svg>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '8px' }}>
                  <span>Loss</span>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: '1',
                      height: '14px',
                      borderRadius: '7px',
                      background: 'linear-gradient(90deg, #0E1236, #22348F, #5A42CC, #A356DD, #E58BD0, #FFE1F0)',
                    }}
                  ></span>
                  <span>Profit</span>
                </div>
              </section>
              <section aria-label="Controls" style={{ flex: '1 1 340px', minWidth: '0' }}>
                <div aria-live="polite">
                  <span style={{ color: '#B4B8D6' }}>{v.word} per day</span>
                  <div
                    style={{
                      fontFamily: 'Gabarito, sans-serif',
                      fontWeight: '700',
                      fontSize: '60px',
                      lineHeight: '1.05',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {v.money}
                  </div>
                  <p style={{ margin: '10px 0 0', fontSize: '18px', minHeight: '80px' }}>{v.advice}</p>
                </div>
                <label style={{ display: 'block', marginTop: '14px' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
                    <span>Market price</span>
                    <span>{v.priceText}</span>
                  </span>
                  <input type="range" min="12" max="50" value={v.p} onChange={v.setP} />
                </label>
                <label style={{ display: 'block', marginTop: '10px' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
                    <span>Loaves per day</span>
                    <span>{v.q}</span>
                  </span>
                  <input type="range" min="0" max="100" value={v.q} onChange={v.setQ} />
                </label>
                <dl
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '14px 24px',
                    margin: '20px 0 0',
                    padding: '18px 0',
                    borderTop: '1px solid #2B2F52',
                    borderBottom: '1px solid #2B2F52',
                  }}
                >
                  <div>
                    <dt style={{ color: '#B4B8D6' }}>Next loaf earns (MR)</dt>
                    <dd style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{v.priceText}</dd>
                  </div>
                  <div>
                    <dt style={{ color: '#B4B8D6' }}>Next loaf costs (MC)</dt>
                    <dd style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{v.mcText}</dd>
                  </div>
                </dl>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                  <button
                    onClick={v.hot}
                    style={{
                      minHeight: '48px',
                      padding: '0 22px',
                      border: '0',
                      borderRadius: '24px',
                      background: '#A9B5FF',
                      color: '#0C0D16',
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    Show the hottest spot
                  </button>
                  <button
                    onClick={v.toggleRidge}
                    aria-pressed={v.ridge}
                    style={{
                      minHeight: '48px',
                      padding: '0 22px',
                      border: '1.5px solid #6B72A8',
                      borderRadius: '24px',
                      background: '#191B2E',
                      color: '#E8E9F5',
                      fontSize: '16px',
                      fontWeight: '600',
                    }}
                  >
                    {v.ridgeText}
                  </button>
                </div>
                <p style={{ margin: '16px 0 0', color: '#C9CCE6' }}>{v.ridgeNote}</p>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
