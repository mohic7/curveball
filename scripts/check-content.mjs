// Checks that every section is complete, has a figure, and that points on graphs sit on their curves.
import { micro } from '../src/data/micro.js';
import { macro } from '../src/data/macro.js';
import { figures } from '../src/data/figures.js';

let problems = 0, count = 0;
const used = new Set();
const bad = (message) => { problems++; console.log('✗ ' + message); };

for (const [course, units] of [['Micro', micro], ['Macro', macro]]) {
  for (const unit of units) {
    unit.sections.forEach((s, i) => {
      count++;
      if (s.n !== `${unit.n}.${i + 1}`) bad(`${course} ${s.n} is out of order`);
      for (const key of ['name', 'idea', 'slip', 'ask', 'answer']) if (!s[key]) bad(`${course} ${s.n} has no ${key}`);
      if (s.points.length < 3) bad(`${course} ${s.n} needs at least three points`);
      if (!figures[s.figure]) bad(`${course} ${s.n} uses a missing figure: ${s.figure}`);
      used.add(s.figure);
    });
  }
}
for (const [name, fig] of Object.entries(figures)) {
  if (!used.has(name)) bad(`figure ${name} is never used`);
  if (fig.type !== 'graph') continue;
  for (const p of fig.points ?? []) {
    if (name === 'ppc' && p.label !== 'Efficient') continue;
    const hits = fig.lines.filter((l) => (l.f ? p.q >= l.from - 1 && p.q <= l.to + 1 && Math.abs(l.f(p.q) - p.p) < 0.6 : Math.abs(l.q - p.q) < 0.2)).length;
    if (!hits) bad(`${name}: the point (${p.q.toFixed(1)}, ${p.p.toFixed(1)}) is not on any curve`);
    if (hits < 2 && p.guide) console.log(`  note: ${name} has a guided point on one curve only (${p.q.toFixed(1)}, ${p.p.toFixed(1)})`);
  }
}
console.log(`${count} sections, ${Object.keys(figures).length} figures, ${problems} problems`);
process.exit(problems ? 1 : 0);
