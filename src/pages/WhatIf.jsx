import { Component, Fragment } from 'react';

export default class WhatIf extends Component {
  constructor(props) {
    super(props);
    this.state = { ev: 0, shown: 2, hint: '' };
  }
  data() {
    const line = (m, b, x0, x1) => `M${x0} ${m * x0 + b}L${x1} ${m * x1 + b}`;
    const AD = (s) => line(0.75, -16.65 - 0.75 * s, Math.max(36, 62 + s), Math.min(200, 172 + s));
    const AS = (s) => line(-0.72, 152.4 + 0.72 * s, Math.max(36, 45 + s), 172 + s);
    const LR = 'M115 18V146',
      PQ = { xa: 'Real GDP', ya: 'Price level' },
      UI = { xa: 'Unemployment rate', ya: 'Inflation rate' };
    const PC = (s) => line(0.667, 3.3 - 0.667 * s, 42 + s, 180);
    return [
      {
        name: 'The Fed raises rates',
        title: 'the Fed raises rates',
        steps: [
          {
            name: 'Reserve market',
            fixed: 'M150 22V146',
            before: 'M44 24L91 80H200',
            after: 'M44 24L71 56H200',
            p: [150, 80, 150, 56],
            xa: 'Quantity of reserves',
            ya: 'Policy rate',
            text: 'With ample reserves, the Fed raises the interest it pays on them, and the policy rate follows.',
          },
          {
            name: 'Investment',
            fixed: '',
            before: '',
            after: 'M44 32.6L185 123.2',
            p: [120, 81.4, 85, 58.9],
            xa: 'Investment',
            ya: 'Real interest rate',
            text: 'Borrowing costs more, so firms invest less. This is a movement along the curve.',
          },
          {
            name: 'AD-AS',
            ask: 'Firms invest less. What happens to aggregate demand?',
            a: 'It increases',
            b: 'It decreases',
            ok: 1,
            miss: 'Investment is one part of aggregate demand: C + I + G + net exports.',
            fixed: AS(0),
            before: AD(0),
            after: AD(-35),
            p: [115, 69.6, 97.1, 82.5],
            ...PQ,
            text: 'Aggregate demand shifts left. Real GDP and the price level both fall.',
          },
          {
            name: 'Phillips curve',
            ask: 'Output and prices fell. Where do we move on the short-run Phillips curve?',
            a: 'Less inflation, more unemployment',
            b: 'More inflation, less unemployment',
            ok: 0,
            miss: 'Lower output needs fewer workers. What does that do to unemployment?',
            fixed: '',
            before: '',
            after: PC(0),
            p: [100, 70, 135, 93.3],
            ...UI,
            text: 'Inflation cools while unemployment rises. Demand shocks move us along the curve.',
          },
        ],
      },
      {
        name: 'Government spending rises',
        title: 'government spending rises',
        steps: [
          {
            name: 'AD-AS',
            fixed: AS(0),
            before: AD(0),
            after: AD(35),
            p: [115, 69.6, 132.9, 56.7],
            ...PQ,
            text: 'Spending adds to aggregate demand directly. Real GDP and the price level rise.',
          },
          {
            name: 'Phillips curve',
            fixed: '',
            before: '',
            after: PC(0),
            p: [100, 70, 70, 50],
            ...UI,
            text: 'More output means lower unemployment, with higher inflation.',
          },
          {
            name: 'Loanable funds',
            ask: 'The government borrows to pay for it. What happens to the real interest rate?',
            a: 'It rises',
            b: 'It falls',
            ok: 0,
            miss: 'More borrowing means more demand for loanable funds.',
            fixed: AS(0),
            before: AD(0),
            after: AD(35),
            p: [115, 69.6, 132.9, 56.7],
            xa: 'Loanable funds',
            ya: 'Real interest rate',
            text: 'Demand for loanable funds shifts right, so the real interest rate rises.',
          },
          {
            name: 'Investment',
            ask: 'The real interest rate rose. What do private firms do?',
            a: 'Invest more',
            b: 'Invest less',
            ok: 1,
            miss: 'A higher rate makes borrowing for new equipment more expensive.',
            fixed: '',
            before: '',
            after: 'M44 32.6L185 123.2',
            p: [120, 81.4, 85, 58.9],
            xa: 'Investment',
            ya: 'Real interest rate',
            text: 'Private investment falls. This is crowding out, and it can slow long-run growth.',
          },
        ],
      },
      {
        name: 'Oil prices jump',
        title: 'oil prices jump',
        steps: [
          {
            name: 'AD-AS',
            fixed: AD(0),
            before: AS(0),
            after: AS(-30),
            p: [115, 69.6, 100.3, 58.6],
            ...PQ,
            text: 'Costs rise for most firms, so short-run aggregate supply shifts left. Output falls and prices rise.',
          },
          {
            name: 'Phillips curve',
            fixed: '',
            before: PC(0),
            after: PC(30),
            p: [100, 70, 115, 60],
            ...UI,
            text: 'The whole short-run curve shifts right: more inflation and more unemployment together.',
          },
          {
            name: 'If policy steps in',
            ask: 'The Fed raises aggregate demand to restore output. What happens to prices?',
            a: 'They rise even more',
            b: 'They return to normal',
            ok: 0,
            miss: 'Shift AD right on the first graph. Which way does the price level go?',
            fixed: AS(-30),
            before: AD(0),
            after: AD(29),
            p: [100.3, 58.6, 115, 48],
            ...PQ,
            text: 'Output recovers, but the price level climbs further. Policy cannot fix both at once.',
          },
          {
            name: 'If policy waits',
            ask: 'Nobody steps in and unemployment stays high. What happens to nominal wages?',
            a: 'They rise over time',
            b: 'They fall over time',
            ok: 1,
            miss: 'High unemployment means many workers compete for each job.',
            fixed: AD(0) + LR,
            before: AS(-30),
            after: AS(0),
            p: [100.3, 58.6, 115, 69.6],
            ...PQ,
            text: 'Lower wages cut costs. Short-run supply shifts back until output returns to its long-run level.',
          },
        ],
      },
      {
        name: 'Shoppers lose confidence',
        title: 'shoppers lose confidence',
        steps: [
          {
            name: 'AD-AS',
            fixed: AS(0),
            before: AD(0),
            after: AD(-35),
            p: [115, 69.6, 97.1, 82.5],
            ...PQ,
            text: 'Households spend less, so aggregate demand shifts left. Real GDP and the price level fall.',
          },
          {
            name: 'Phillips curve',
            fixed: '',
            before: '',
            after: PC(0),
            p: [100, 70, 135, 93.3],
            ...UI,
            text: 'The economy slides down the short-run curve: less inflation, more unemployment.',
          },
          {
            name: 'If the Fed steps in',
            ask: 'The Fed wants to lift spending. What does it do to its policy rate?',
            a: 'Raise it',
            b: 'Lower it',
            ok: 1,
            miss: 'Which one makes borrowing for homes and machines cheaper?',
            fixed: 'M150 22V146',
            before: 'M44 24L71 56H200',
            after: 'M44 24L91 80H200',
            p: [150, 56, 150, 80],
            xa: 'Quantity of reserves',
            ya: 'Policy rate',
            text: 'It pays less interest on reserves. Other rates follow, investment rises and AD moves back to the right.',
          },
          {
            name: 'If policy waits',
            ask: 'Nobody steps in and unemployment stays high. Which curve moves in the long run?',
            a: 'Short-run aggregate supply',
            b: 'Long-run aggregate supply',
            ok: 0,
            miss: 'Potential output depends on resources and technology. Did either of those change?',
            fixed: AD(-35) + LR,
            before: AS(0),
            after: AS(36.5),
            p: [97.1, 82.5, 115, 95.9],
            ...PQ,
            text: 'Wages fall over time, so SRAS shifts right. Output returns to potential at a lower price level.',
          },
        ],
      },
    ];
  }
  renderVals() {
    const { ev, shown, hint } = this.state,
      all = this.data(),
      cur = all[ev];
    return {
      title: cur.title,
      hint,
      restart: () => this.setState({ shown: 2, hint: '' }),
      events: all.map((e, i) => ({
        name: e.name,
        on: i === ev,
        bg: i === ev ? '#A9B5FF' : '#191B2E',
        ink: i === ev ? '#0C0D16' : '#E8E9F5',
        go: () => this.setState({ ev: i, shown: 2, hint: '' }),
      })),
      steps: cur.steps.map((s, i) => {
        const on = i < shown,
          pick = (k) => () =>
            k === s.ok ? this.setState({ shown: shown + 1, hint: '' }) : this.setState({ hint: 'Not quite. ' + s.miss });
        const [x0, y0, x1, y1] = s.p;
        return {
          ...s,
          fixed: s.fixed || 'M0 0',
          before: s.before || 'M0 0',
          x0,
          y0,
          x1,
          y1,
          arrow: `M${x0} ${y0}L${x1} ${y1}`,
          shown: on,
          asking: i === shown,
          locked: i > shown,
          pickA: pick(0),
          pickB: pick(1),
          bg: on ? '#191B2E' : i === shown ? '#2B2656' : '#0C0D16',
          ink: '#E8E9F5',
          edge: on ? 'solid #191B2E' : i === shown ? 'solid #D3A6FF' : 'dashed #6B72A8',
        };
      }),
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
            <h1 style={{ margin: '0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '48px', lineHeight: '1.05' }}>
              What happens if {v.title}?
            </h1>
            <p style={{ margin: '10px 0 0', fontSize: '18px', maxWidth: '640px' }}>
              Predict each link in the chain. A right answer moves the next graph.
            </p>
            <div role="group" aria-label="Choose an event" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '22px' }}>
              {v.events.map((e, i1) => (
                <Fragment key={i1}>
                  <button
                    onClick={e.go}
                    aria-pressed={e.on}
                    style={{
                      minHeight: '48px',
                      padding: '0 20px',
                      border: '1.5px solid #6B72A8',
                      borderRadius: '999px',
                      background: e.bg,
                      color: e.ink,
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    {e.name}
                  </button>
                </Fragment>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '24px', marginTop: '32px' }}>
              {v.steps.map((s, i1) => (
                <Fragment key={i1}>
                  <section
                    aria-label={s.name}
                    style={{
                      minHeight: 'var(--card)',
                      boxSizing: 'border-box',
                      borderRadius: '18px',
                      border: `2px ${s.edge}`,
                      background: s.bg,
                      color: s.ink,
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <h2
                      style={{ margin: '0', fontFamily: 'Gabarito, sans-serif', fontWeight: '700', fontSize: '23px', lineHeight: '1.15' }}
                    >
                      {s.name}
                    </h2>
                    {s.shown && (
                      <>
                        <svg
                          role="img"
                          aria-label={s.text}
                          viewBox="0 0 220 176"
                          style={{ display: 'block', width: '100%', height: 'auto', marginTop: '14px' }}
                        >
                          <path d="M28 10V146H206" fill="none" stroke="#E8E9F5" strokeWidth="2.5"></path>
                          <path d={s.fixed} fill="none" stroke="#E8E9F5" strokeWidth="3"></path>
                          <path d={s.before} fill="none" stroke="#7DA6FF" strokeWidth="2.5" strokeDasharray="5 5"></path>
                          <path d={s.after} fill="none" stroke="#7DA6FF" strokeWidth="4.5" strokeLinecap="round"></path>
                          <circle cx={s.x0} cy={s.y0} r="5" fill="#191B2E" stroke="#E8E9F5" strokeWidth="2.5"></circle>
                          <path d={s.arrow} fill="none" stroke="#D3A6FF" strokeWidth="3"></path>
                          <circle cx={s.x1} cy={s.y1} r="6.5" fill="#D3A6FF"></circle>
                          <text x="28" y="166" fontSize="13" fill="#E8E9F5">
                            {s.xa}
                          </text>
                          <text x="17" y="142" fontSize="13" fill="#E8E9F5" transform="rotate(-90 17 142)">
                            {s.ya}
                          </text>
                        </svg>
                        <p style={{ margin: '12px 0 0' }}>{s.text}</p>
                      </>
                    )}
                    {s.asking && (
                      <>
                        <p style={{ margin: '14px 0 0', fontSize: '19px', lineHeight: '1.35' }}>{s.ask}</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                          <button
                            onClick={s.pickA}
                            style={{
                              minHeight: '52px',
                              border: '0',
                              borderRadius: '26px',
                              background: '#A9B5FF',
                              color: '#0C0D16',
                              fontSize: '17px',
                              fontWeight: '700',
                            }}
                          >
                            {s.a}
                          </button>
                          <button
                            onClick={s.pickB}
                            style={{
                              minHeight: '52px',
                              border: '0',
                              borderRadius: '26px',
                              background: '#A9B5FF',
                              color: '#0C0D16',
                              fontSize: '17px',
                              fontWeight: '700',
                            }}
                          >
                            {s.b}
                          </button>
                        </div>
                        <p aria-live="polite" style={{ margin: '16px 0 0', fontWeight: '600' }}>
                          {v.hint}
                        </p>
                      </>
                    )}
                    {s.locked && (
                      <>
                        <p style={{ margin: '14px 0 0' }}>Locked</p>
                      </>
                    )}
                  </section>
                </Fragment>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px', marginTop: '28px' }}>
              <button
                onClick={v.restart}
                style={{
                  minHeight: '48px',
                  padding: '0 22px',
                  border: '0',
                  borderRadius: '10px',
                  background: '#A9B5FF',
                  color: '#0C0D16',
                  fontSize: '16px',
                  fontWeight: '700',
                }}
              >
                Start the chain again
              </button>
              <p style={{ margin: '0' }}>Dashed line and open dot: before. Solid line and filled dot: after.</p>
            </div>
          </main>
        </div>
      </>
    );
  }
}
