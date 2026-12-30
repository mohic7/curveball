// A font picker for the private preview. It is left out of the public site.
import { useState } from 'react';
import '@fontsource/lexend/latin-400.css';
import '@fontsource/lexend/latin-600.css';
import '@fontsource/lexend/latin-700.css';
import '@fontsource/sora/latin-700.css';
import '@fontsource/literata/latin-700.css';
import '@fontsource/bricolage-grotesque/latin-700.css';
import '@fontsource/atkinson-hyperlegible-next/latin-400.css';
import '@fontsource/atkinson-hyperlegible-next/latin-600.css';
import '@fontsource/atkinson-hyperlegible-next/latin-700.css';

const fonts = [
  ['Now', 'Gabarito', 'Figtree'],
  ['A: Clear', 'Lexend', 'Lexend'],
  ['B: Quirky', 'Bricolage Grotesque', 'Atkinson Hyperlegible Next'],
  ['C: Bookish', 'Literata', 'Figtree'],
  ['D: Space', 'Sora', 'Figtree'],
];
export default function FontLab() {
  const [at, setAt] = useState(0);
  const pick = (i) => {
    setAt(i);
    document.documentElement.style.setProperty('--display', `'${fonts[i][1]}', sans-serif`);
    document.documentElement.style.setProperty('--text', `'${fonts[i][2]}', system-ui, sans-serif`);
  };
  return (
    <div className="font-lab" role="group" aria-label="Try a font">
      <span>Font</span>
      {fonts.map(([name], i) => (
        <button key={name} aria-pressed={at === i} onClick={() => pick(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}
