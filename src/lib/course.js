// Joins both courses into one list of units, sections and connections.
import { micro } from '../data/micro.js';
import { macro } from '../data/macro.js';
import { links as rawLinks } from '../data/links.js';

import { library } from '../data/library.js';

const build = (units, course) =>
  units.map((u) => {
    const id = `${course.toLowerCase()}-${u.n}`;
    return {
      ...u,
      id,
      course,
      sections: u.sections.map((s) => ({
        ...s,
        id: `${course.toLowerCase()}-${s.n}`,
        course,
        unitId: id,
        unitName: u.name,
        where: `${course}, Unit ${u.n}`,
      })),
    };
  });

export const units = [...build(micro, 'Micro'), ...build(macro, 'Macro')];
export const sections = units.flatMap((u) => u.sections);
export const sectionById = Object.fromEntries(sections.map((s) => [s.id, s]));
export const unitById = Object.fromEntries(units.map((u) => [u.id, u]));
export const unitsOf = (course) => units.filter((u) => u.course === course);
export const links = rawLinks;

// Sections that have something interactive to play with.
const play = {
  graphs: ['micro-2.1', 'micro-2.2', 'micro-2.6', 'micro-2.7', 'micro-2.8', 'macro-1.4', 'macro-1.5', 'macro-1.6'],
  layers: ['micro-4.1', 'micro-4.2', 'micro-4.3', 'micro-6.4'],
  'heat-map': ['micro-3.2', 'micro-3.4', 'micro-3.5', 'micro-3.6', 'micro-3.7'],
  'what-if': ['macro-3.5', 'macro-3.6', 'macro-3.7', 'macro-3.8', 'macro-4.6', 'macro-4.7', 'macro-5.1', 'macro-5.2', 'macro-5.5'],
};
const words = {
  graphs: 'Move this graph yourself',
  layers: 'Take the monopoly graph apart',
  'heat-map': 'Find the best quantity on the heat map',
  'what-if': 'Follow it through a what-if chain',
};
export const playFor = (id) => {
  const page = Object.keys(play).find((p) => play[p].includes(id));
  return page && { href: `#/${page}`, text: words[page] };
};

// Graphs that help with a section. Its own come first, then ones it shares.
export const graphsFor = (id) => [...library.filter((g) => g.home === id), ...library.filter((g) => g.also.includes(id))];
export const graphByKey = Object.fromEntries(library.map((g) => [g.key, g]));

// Graphs next to this one: same section first, then sections it is linked to.
export const nearGraphs = (g) => {
  const linked = links.filter((l) => l.includes(g.home)).map((l) => (l[0] === g.home ? l[1] : l[0]));
  const near = [g.home, ...g.also, ...linked].flatMap((id) => library.filter((x) => x.home === id));
  return [...new Set(near)].filter((x) => x !== g).slice(0, 6);
};
