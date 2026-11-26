# IPERFrag – project website

Website of the ANR project **IPERFrag** (ANR-24-CE51-7152): *Image-based assessment of a 3D hyperbolic gradient damage modelling for fragmentation in brittle solids*.

Published with GitHub Pages at https://anr-iperfrag.github.io

## Structure

- `index.html` – home page (about, work programme, team, publications, events, tools, news feed)
- `task-1.html`, `task-2.html`, `task-3.html` – one page per task, with a detailed box per publication
- `assets/publications.js` – the list of publications and their summaries (feeds the home page and the task pages)
- `assets/site.css`, `assets/site.js`, `assets/fragments.js` – styles and scripts
- `assets/graphical-abstract.svg` – graphical abstract of the project
- `docs/` – documents offered for download (e.g. workshop programme)

## Updating the site

The site is plain HTML/CSS/JavaScript, with no build step. Edit the files, commit and push to `main`: the site is updated within a minute or two.

- **New publication**: add an entry to `PUBLICATIONS` in `assets/publications.js`.
- **News item**: add an entry to the `NEWS` list at the bottom of `index.html`.
- After changing `assets/graphical-abstract.svg`, increase the `?v=` number where it is referenced in `index.html`, so that browsers reload it.

Funded by the French National Research Agency (ANR).
