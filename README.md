# IPERFrag – project website

Website of the ANR project **IPERFrag** (ANR-24-CE51-7152): *Image-based assessment of a 3D hyperbolic gradient damage modelling for fragmentation in brittle solids*.

Published with GitHub Pages at https://anr-iperfrag.github.io

## Structure

- `index.html` – home page (about, work programme, team, publications, events, tools, news feed)
- `task-1.html`, `task-2.html`, `task-3.html` – one page per task, with a detailed box per publication
- `assets/publications.js` – the list of publications and their summaries (feeds the home page and the task pages)
- `assets/site.css`, `assets/site.js`, `assets/fragments.js` – styles and scripts
- `assets/graphical-abstract.svg` – graphical abstract of the project
- `assets/logo/` – project logo (`iperfrag-logo.svg`), favicons and the image shown when the site is shared (`iperfrag-share.png`). The source files of the logo are kept outside the site.
- `docs/` – documents offered for download (workshop programme, internship offer, `IPERFrag_media_kit.zip` with the logo and QR codes)

## Updating the site

The site is plain HTML/CSS/JavaScript, with no build step. Edit the files, commit and push to `main`: the site is updated within a minute or two.

- **New publication**: add an entry to `PUBLICATIONS` in `assets/publications.js`.
- **News item**: add an entry to the `NEWS` list at the bottom of `index.html`.
- After changing `assets/graphical-abstract.svg`, increase the `?v=` number where it is referenced in `index.html`, so that browsers reload it.

### Copy the lists into the HTML (for search engines)

The publication list, the task-page boxes and the news feed are displayed with JavaScript, from `assets/publications.js` and the `NEWS` list. A copy of the same content is also written into the HTML files, between `<!-- prerendered:start -->` and `<!-- prerendered:end -->`, so that search engines can read it. After editing publications or news, refresh that copy:

```bash
python3 tools/prerender.py
```

Do not edit the content between these markers by hand: it is overwritten. If you forget to run the script, visitors still see the up-to-date content (JavaScript replaces the copy); only search engines see the older version until the next run.

Funded by the French National Research Agency (ANR).
