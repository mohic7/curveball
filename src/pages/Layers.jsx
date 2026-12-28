import { Component, Fragment } from 'react';
import ViewTabs from '../components/ViewTabs.jsx';

export default class Layers extends Component {
  constructor(props) {
    super(props);
    this.state = { e: 100, on: -1 };
  }
  renderVals() {
    const { e, on } = this.state,
      k = e / 100,
      X = (q) => +(40 + 3.2 * q).toFixed(1),
      Y = (p) => +(280 - 2.5 * p).toFixed(1);
    const atc = Array.from({ length: 30 }, (_, i) => {
      const q = 9 + i * 3;
      return (i ? 'L' : 'M') + X(q) + ' ' + Y(500 / q + 10 + 0.2 * q);
    }).join('');
    const w = (x, y, s, c, t) => ({ x, y, s, c, t: t || 'start' }),
      T = '#E8E9F5',
      D = '#7DA6FF',
      S = '#D3A6FF';
    const raw = [
      {
        name: 'Axes',
        color: T,
        a: `M${X(0)} ${Y(102)}V${Y(0)}H${X(104)}`,
        words: [w(48, 22, 'Price', T), w(372, 302, 'Quantity', T, 'end')],
        text: 'Price and cost go up the side. Quantity goes along the bottom. Label both before anything else.',
      },
      {
        name: 'Demand and marginal revenue',
        color: D,
        color2: '#4FC3E8',
        a: `M${X(0)} ${Y(90)}L${X(100)} ${Y(10)}`,
        b: `M${X(0)} ${Y(90)}L${X(56)} ${Y(0.4)}`,
        words: [w(X(97), Y(16), 'D', D), w(X(52), Y(13), 'MR', '#7FD6F2')],
        text: 'To sell one more, a monopolist lowers the price on every unit. So marginal revenue falls twice as fast as demand.',
      },
      {
        name: 'Marginal cost and average total cost',
        color: S,
        color2: '#F0A6D8',
        a: `M${X(4)} ${Y(11.6)}L${X(98)} ${Y(49.2)}`,
        b: atc,
        words: [w(X(92), Y(53), 'MC', S), w(X(92), Y(27), 'ATC', '#F0A6D8')],
        text: 'Marginal cost crosses average total cost at its lowest point. Draw that crossing carefully.',
      },
      {
        name: 'The monopolist’s choice',
        color: '#FFFFFF',
        dash: '6 7',
        a: `M${X(40)} ${Y(0)}V${Y(58)}H${X(0)}`,
        words: [w(X(40), 298, 'Qm', T, 'middle'), w(32, Y(58) + 5, 'Pm', T, 'end')],
        text: 'Find where MR equals MC, go down for quantity, then up to the demand curve for price.',
      },
      {
        name: 'Profit',
        color: '#8F9BFF',
        area: `M${X(0)} ${Y(58)}H${X(40)}V${Y(30.5)}H${X(0)}Z`,
        words: [w(X(33), Y(50), 'Profit', '#0C0D16', 'middle')],
        text: 'The box between price and average total cost at the chosen quantity. Its area is total profit.',
      },
      {
        name: 'Deadweight loss',
        color: '#E58BD0',
        area: `M${X(40)} ${Y(58)}L${X(66.7)} ${Y(36.7)}L${X(40)} ${Y(26)}Z`,
        words: [w(X(48), Y(65), 'Deadweight loss', '#F3B4E2')],
        text: 'Units people value above marginal cost that never get made, because the monopolist holds output back.',
      },
    ];
    return {
      e,
      setE: (ev) => this.setState({ e: +ev.target.value }),
      toggle: () => this.setState({ e: e > 50 ? 0 : 100 }),
      toggleText: e > 50 ? 'Close the graph' : 'Pull it apart',
      scene: `translateY(${(k * 118).toFixed(0)}px) scale(${(1.12 - k * 0.3).toFixed(3)}) rotateX(${(k * 60).toFixed(1)}deg) rotateZ(${(-k * 34).toFixed(1)}deg)`,
      plateOp: (k * 0.5).toFixed(2),
      edgeOp: (k * 0.8).toFixed(2),
      layers: raw.map((l, i) => ({
        area: 'M0 0',
        b: 'M0 0',
        a: 'M0 0',
        color2: l.color,
        dash: 'none',
        ...l,
        plate: '#1B1E38',
        tf: `translateZ(${(i * (k * 74 + 0.5)).toFixed(1)}px)`,
        op: on < 0 || on === i ? 1 : 0.4,
        on: on === i,
        pick: () => this.setState({ on: on === i ? -1 : i }),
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
            fontFamily: 'Figtree, system-ui, sans-serif',
            fontSize: '16px',
            lineHeight: '1.45',
          }}
        >
          <main style={{ maxWidth: '1280px', margin: '0 auto', boxSizing: 'border-box', padding: '28px var(--side) 40px' }}>
            <ViewTabs group="graphs" here="layers" />
            <h1 style={{ margin: '20px 0 0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '42px', lineHeight: '1.05' }}>
              Take the monopoly graph apart
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#B4B8D6' }}>
              Pull the layers apart to see how it is built, then close it to get the exam graph back.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 40px', marginTop: '20px' }}>
              <section aria-label="Layered graph" style={{ flex: '999 1 560px', minWidth: '0' }}>
                <div
                  style={{
                    height: '590px',
                    display: 'grid',
                    placeItems: 'center',
                    overflow: 'hidden',
                    perspective: '1700px',
                    borderRadius: '24px',
                    background: '#131524',
                  }}
                >
                  <div className="fit">
                    <div
                      style={{
                        position: 'relative',
                        width: '480px',
                        height: '384px',
                        transformStyle: 'preserve-3d',
                        transition: 'transform 500ms cubic-bezier(.3,.7,.2,1)',
                        transform: v.scene,
                      }}
                    >
                      {v.layers.map((l, i1) => (
                        <Fragment key={i1}>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 400 320"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              width: '100%',
                              height: '100%',
                              overflow: 'visible',
                              transition: 'transform 500ms cubic-bezier(.3,.7,.2,1), opacity 250ms',
                              transform: l.tf,
                              opacity: l.op,
                            }}
                          >
                            <rect
                              x="0"
                              y="0"
                              width="400"
                              height="320"
                              rx="14"
                              fill={l.plate}
                              fillOpacity={v.plateOp}
                              stroke={l.color}
                              strokeOpacity={v.edgeOp}
                              strokeWidth="1.5"
                            ></rect>
                            <path d={l.area} fill={l.color} fillOpacity="0.72"></path>
                            <path
                              d={l.a}
                              fill="none"
                              stroke={l.color}
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeDasharray={l.dash}
                            ></path>
                            <path d={l.b} fill="none" stroke={l.color2} strokeWidth="4" strokeLinecap="round"></path>
                            {l.words.map((w, i2) => (
                              <Fragment key={i2}>
                                <text x={w.x} y={w.y} fontSize="15" fontWeight="700" textAnchor={w.t} fill={w.c}>
                                  {w.s}
                                </text>
                              </Fragment>
                            ))}
                          </svg>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px', marginTop: '18px' }}>
                  <button
                    onClick={v.toggle}
                    style={{
                      minHeight: '48px',
                      padding: '0 24px',
                      border: '0',
                      borderRadius: '24px',
                      background: '#A9B5FF',
                      color: '#0C0D16',
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    {v.toggleText}
                  </button>
                  <label style={{ flex: '1 1 260px', display: 'flex', alignItems: 'center', gap: '14px', fontWeight: '600' }}>
                    Distance
                    <input type="range" min="0" max="100" value={v.e} onChange={v.setE} />
                  </label>
                </div>
              </section>
              <section aria-label="Layers" style={{ flex: '1 1 330px', minWidth: '0' }}>
                <h2 style={{ margin: '0 0 6px', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '24px' }}>
                  Bottom to top
                </h2>
                <ol style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                  {v.layers.map((l, i1) => (
                    <Fragment key={i1}>
                      <li style={{ borderBottom: '1px solid #2B2F52' }}>
                        <button
                          onClick={l.pick}
                          aria-expanded={l.on}
                          style={{
                            width: '100%',
                            minHeight: '56px',
                            padding: '10px 0',
                            border: '0',
                            background: 'transparent',
                            color: '#E8E9F5',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '14px',
                            textAlign: 'left',
                            fontSize: '17px',
                            fontWeight: '600',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{ width: '22px', height: '16px', borderRadius: '4px', background: l.color }}
                          ></span>
                          {l.name}
                        </button>
                        {l.on && (
                          <>
                            <p style={{ margin: '0', padding: '0 0 16px 36px', color: '#C9CCE6' }}>{l.text}</p>
                          </>
                        )}
                      </li>
                    </Fragment>
                  ))}
                </ol>
                <p style={{ margin: '18px 0 0', color: '#B4B8D6' }}>Choose a layer to light it up. Choose it again to see them all.</p>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
