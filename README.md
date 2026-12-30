# Curveball

Interactive AP Microeconomics and AP Macroeconomics: notes for every section, graphs you can move, and a 3D map of how the ideas connect.

## What's inside

- **Cosmos, Spiral and Map:** three ways to explore all 78 sections. Students can branch their own ideas in the cosmos.
- **Study:** notes for all 12 units, each with a figure, an analogy, a worked example, a line to remember, a common mistake and questions. Students write their own notes beside each section.
- **Graphs:** 98 graphs sorted by topic, each drawn step by step and linked to the cosmos. Also a supply and demand graph you can drag, a monopoly graph that comes apart in layers, and a profit heat map.
- **What if:** predict each link in a chain of linked macro graphs.
- **Practice:** 162 multiple-choice questions, 12 written questions with sample answers, 10 build-the-graph problems, and links to real exam questions sorted by topic.
- **Notebook:** search, flashcards with spaced repetition, mistakes to revisit, and backup.

Everything a student saves stays in their own browser. There are no accounts and no tracking.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

## Put it online with GitHub Pages

1. On GitHub, create a new empty **public** repository called `curveball`. Do not add a README.
2. In that repository, open **Settings → Pages**, and set **Source** to **GitHub Actions**.
3. In your terminal, inside this folder, run these with your own username:

```bash
git init -b main
git add .
git commit -m "First version of Curveball"
git remote add origin https://github.com/YOUR-USERNAME/curveball.git
git push -u origin main
```

4. Open the **Actions** tab and wait for the green check. Your site is at `https://YOUR-USERNAME.github.io/curveball/`.

Every later push to `main` updates the site by itself.

## Change the content

| To change | Edit |
|---|---|
| Notes | `src/data/micro.js` and `src/data/macro.js` |
| Analogies, examples and lines to remember | `src/data/extras.js` |
| Figures | `src/data/figures.js` and `src/data/moreFigures.js` |
| Which topics a graph belongs to | `src/data/library.js` |
| Multiple-choice questions | `src/data/questions.js` |
| Written questions | `src/data/frqs.js` |
| Real exam links | `src/data/exams.js` |
| Connections in the cosmos | `src/data/links.js` |
| Build-the-graph problems | `src/data/practice.js` |
| Colors and spacing | `src/styles.css` |

After editing, run `npm run check`. It makes sure every section is complete and that marked points sit on their curves.

## Credits

Built with React and Vite. Fonts: Figtree and Source Serif 4, both under the SIL Open Font License.

AP is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this site.
