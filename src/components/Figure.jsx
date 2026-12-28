import { figures } from '../data/figures.js';

const colour = { d: '#7da6ff', s: '#d3a6ff', c: '#6fd3ee', k: '#f0a6d8', w: '#e8e9f5' };
const fill = { d: '#2f4a8f', s: '#5b3d8c', k: '#e8a9d6' };
const X = (q) => 48 + q * 3.05;
const Y = (p) => 226 - p * 2;
const pt = (q, p) => `${X(q).toFixed(1)} ${Y(p).toFixed(1)}`;

function trace(f, from, to) {
  let d = '',
    last = null;
  for (let i = 0; i <= 120; i++) {
    const q = from + ((to - from) * i) / 120,
      p = f(q);
    if (p < -0.5 || p > 101) {
      last = null;
      continue;
    }
    d += (last === null ? 'M' : 'L') + pt(q, p);
    last = [q, p];
  }
  return d;
}

function lineEnd(l) {
  if (l.at) return { x: X(l.at[0]), y: Y(l.at[1]), a: 'start' };
  if (!l.f) return { x: X(l.q), y: Y(l.to ?? 92) - 7, a: 'middle' };
  const steps = Array.from({ length: 121 }, (_, i) => l.from + ((l.to - l.from) * i) / 120).filter((q) => l.f(q) >= -0.5 && l.f(q) <= 101);
  const q = l.end === 'start' ? steps[0] : steps[steps.length - 1];
  return { x: X(q) + 7, y: Y(l.f(q)) + 4, a: 'start' };
}

function Graph({ g }) {
  return (
    <svg className="graph" role="img" aria-label={g.alt} viewBox="0 0 420 268">
      {g.areas?.map((a, i) => {
        const pts =
          a.points ??
          [...Array(41)]
            .flatMap((_, k) => [[a.from + ((a.to - a.from) * k) / 40, 0]])
            .map(([q]) => [q, a.between[0](q)])
            .concat(
              [...Array(41)].map((_, k) => {
                const q = a.to - ((a.to - a.from) * k) / 40;
                return [q, a.between[1](q)];
              }),
            );
        return <path key={i} d={`M${pts.map(([q, p]) => pt(q, p)).join('L')}Z`} fill={fill[a.colour]} />;
      })}
      <path d="M48 20V226H368" fill="none" stroke="#e8e9f5" strokeWidth="2" />
      <text x="48" y="13" className="axis">
        {g.y}
      </text>
      <text x="368" y="260" className="axis" textAnchor="end">
        {g.x}
      </text>
      {g.points?.map(
        (p, i) =>
          (p.guide || p.guideY || p.drop) && (
            <path
              key={i}
              d={(p.guide || p.guideY ? `M48 ${Y(p.p)}H${X(p.q)}` : '') + (p.guide || p.drop ? `M${X(p.q)} ${Y(p.p)}V226` : '')}
              className="guide"
            />
          ),
      )}
      {g.drops?.map(([q, a, b], i) => (
        <path key={i} d={`M${X(q)} ${Y(a)}V${Y(b)}`} className="guide" />
      ))}
      {g.lines.map((l, i) => (
        <path
          key={i}
          d={l.f ? trace(l.f, l.from, l.to) : `M${X(l.q)} 226V${Y(l.to ?? 92)}`}
          fill="none"
          stroke={colour[l.colour]}
          strokeWidth={l.thin ? 1.8 : 3.2}
          strokeLinecap="round"
          strokeDasharray={l.dash ? '4 7' : undefined}
        />
      ))}
      {g.arrows?.map(([a, b, c, d], i) => {
        const x1 = X(a),
          y1 = Y(b),
          x2 = X(c),
          y2 = Y(d),
          t = Math.atan2(y2 - y1, x2 - x1),
          h = (o) => `${x2 - 9 * Math.cos(t + o)} ${y2 - 9 * Math.sin(t + o)}`;
        return (
          <path
            key={i}
            d={`M${x1} ${y1}L${x2} ${y2}M${h(0.5)}L${x2} ${y2}L${h(-0.5)}`}
            fill="none"
            stroke="#e8e9f5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
      {g.points?.map((p, i) => {
        const s = { right: [10, 4, 'start'], top: [0, -11, 'middle'], bottomleft: [-9, 18, 'end'] }[p.side ?? 'right'];
        return (
          <g key={i}>
            <circle cx={X(p.q)} cy={Y(p.p)} r="4.5" fill="#fff" stroke="#131524" strokeWidth="1.5" />
            {p.label && (
              <text x={X(p.q) + s[0]} y={Y(p.p) + s[1]} textAnchor={s[2]}>
                {p.label}
              </text>
            )}
            {p.xl && (
              <text x={X(p.q)} y="242" textAnchor="middle">
                {p.xl}
              </text>
            )}
            {p.yl && (
              <text x="42" y={Y(p.p) + 4} textAnchor="end">
                {p.yl}
              </text>
            )}
          </g>
        );
      })}
      {g.marks?.map(([q, label], i) => (
        <text key={i} x={X(q)} y="242" textAnchor="middle">
          {label}
        </text>
      ))}
      {g.lines.map((l, i) => {
        const e = lineEnd(l);
        return (
          l.label && (
            <text key={i} x={e.x} y={e.y} textAnchor={e.a} fill={colour[l.colour]} className="name">
              {l.label}
            </text>
          )
        );
      })}
      {g.texts?.map(([q, p, s, a = 'start', k], i) => (
        <text key={i} x={X(q)} y={Y(p) + 4} textAnchor={a} fill={k === 'ink' ? '#0c0d16' : '#fff'} className="name">
          {s}
        </text>
      ))}
    </svg>
  );
}

export default function Figure({ name }) {
  const g = figures[name];
  if (!g) return null;
  if (g.type === 'graph') return <Graph g={g} />;
  if (g.type === 'formula')
    return (
      <div className="panel">
        {g.rows.map(([a, b]) => (
          <p className="formula" key={a}>
            <span>{a}</span>
            <strong>{b}</strong>
          </p>
        ))}
        <p className="example">{g.example}</p>
      </div>
    );
  if (g.type === 'cards')
    return (
      <dl className="panel facts">
        {g.items.map(([a, b], i) => (
          <div key={i}>
            <dt>{a}</dt>
            <dd>{b}</dd>
          </div>
        ))}
      </dl>
    );
  return (
    <div className="panel">
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {g.columns.map((c, i) =>
                c ? (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ) : (
                  <td key={i} />
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {g.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) =>
                  i ? (
                    <td key={i}>{c}</td>
                  ) : (
                    <th key={i} scope="row">
                      {c}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {g.note && <p className="example">{g.note}</p>}
    </div>
  );
}
