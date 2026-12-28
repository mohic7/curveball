const groups = {
  explore: [
    'Ways to explore topics',
    [
      ['cosmos', 'Cosmos'],
      ['spiral', 'Spiral'],
      ['map', 'Map'],
    ],
  ],
  graphs: [
    'Ways to explore a graph',
    [
      ['graphs', 'Move it'],
      ['layers', 'Take it apart'],
      ['heat-map', 'Heat map'],
    ],
  ],
};

export default function ViewTabs({ group, here }) {
  const [label, items] = groups[group];
  return (
    <nav aria-label={label} className="tabs">
      {items.map(([id, name]) => (
        <a key={id} href={`#/${id}`} className="tab" aria-current={id === here ? 'page' : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
