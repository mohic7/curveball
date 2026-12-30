// Checks that every section is complete, has a figure, and that points on graphs sit on their curves.
import { micro } from '../src/data/micro.js';
import { macro } from '../src/data/macro.js';
import { figures } from '../src/data/moreFigures.js';
import { library } from '../src/data/library.js';
import { extras } from '../src/data/extras.js';
import { questions } from '../src/data/questions.js';
import { frqs } from '../src/data/frqs.js';
import { exams } from '../src/data/exams.js';
import { links } from '../src/data/links.js';

let problems = 0, count = 0;
const used = new Set(library.map((g) => g.key));
const ids = new Set();
let asked = 0;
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
      const id = `${course.toLowerCase()}-${s.n}`;
      ids.add(id);
      if (extras[id]?.length !== 3 || extras[id].some((x) => !x)) bad(`${id} needs an analogy, an example and a line to remember`);
      if ((questions[id]?.length ?? 0) < 2) bad(`${id} needs at least two questions`);
      for (const [ask, right, wrong, why] of questions[id] ?? []) {
        asked++;
        if (!ask || !why || wrong?.length !== 3 || new Set([right, ...wrong]).size !== 4) bad(`${id} has a broken question: ${ask}`);
      }
    });
  }
}
const known = (where, list) => list.forEach((id) => ids.has(id) || bad(`${where} points to a missing section: ${id}`));
library.forEach((g) => { known(`graph ${g.key}`, [g.home, ...g.also]); if (!figures[g.key]) bad(`the library lists a missing graph: ${g.key}`); });
frqs.forEach((f) => { known(`written question ${f.id}`, f.topics); f.figures.forEach((k) => figures[k] || bad(`${f.id} uses a missing figure: ${k}`)); });
exams.forEach((e) => known(`exam ${e.id}`, e.topics));
links.forEach(([a, b]) => known('a cosmos link', [a, b]));
const listed = new Set(library.map((g) => g.key));
const single = Object.entries(figures).flatMap(([name, f]) => (f.type === 'pair' ? [[name, f.left], [name, f.right]] : [[name, f]]));
for (const [name, fig] of single) {
  if (!used.has(name)) bad(`figure ${name} is never used`);
  if (fig.type !== 'graph') continue;
  if (!listed.has(name)) bad(`graph ${name} is not in the library`);
  for (const p of fig.points ?? []) {
    if (p.free || (name === 'ppc' && p.label !== 'Efficient')) continue;
    const hits = fig.lines.filter((l) => (l.f ? p.q >= l.from - 1 && p.q <= l.to + 1 && Math.abs(l.f(p.q) - p.p) < 0.6 : Math.abs(l.q - p.q) < 0.2)).length;
    if (!hits) bad(`${name}: the point (${p.q.toFixed(1)}, ${p.p.toFixed(1)}) is not on any curve`);
    if (hits < 2 && p.guide) console.log(`  note: ${name} has a guided point on one curve only (${p.q.toFixed(1)}, ${p.p.toFixed(1)})`);
  }
}
console.log(`${count} sections, ${library.length} graphs, ${asked} questions, ${frqs.length} written questions, ${exams.length} exam links, ${problems} problems`);
process.exit(problems ? 1 : 0);
