// IPERFrag – shared page logic (menu, publication lists). Content lives in publications.js.

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const byYear = (a, b) => b.year - a.year;

function pubLinks(p) {
  return [
    p.hal ? `<a href="https://hal.science/${p.hal}">${p.hal}</a>` : "",
    p.doi ? `<a href="https://doi.org/${p.doi}">DOI</a>` : ""
  ].join("");
}

// Home page: compact list, each item points to its task page
function renderPublicationList(el) {
  if (!el) return;
  el.innerHTML = PUBLICATIONS.slice().sort(byYear).map(p => `
    <li class="pub">
      <div class="year">${p.year}</div>
      <div>
        <span class="tag">${esc(p.type)}</span>
        <p class="title">${esc(p.title)}</p>
        <p class="authors">${esc(p.authors)}</p>
        <p class="venue">${esc(p.venue)}</p>
        <div class="links">
          ${pubLinks(p)}
          ${p.task ? `<a class="task-badge" href="task-${p.task}.html#${esc(pubAnchor(p))}">Task ${p.task} · details →</a>` : ""}
        </div>
      </div>
    </li>`).join("");
}

// Anchor of a publication on its task page (grouped works share their group's box)
const pubAnchor = p => p.group ? p.group : `pub-${p.hal || ""}`;
const groups = () => (typeof GROUPS !== "undefined" ? GROUPS : {});

// Summary + key results + optional figure, shared by single and grouped boxes
function detailBody(d) {
  const hasSummary = d.summary && d.summary.trim();
  const results = (d.keyResults || []).filter(Boolean);
  const fig = d.figure && d.figure.src ? d.figure : null;
  return `
      <div class="detail-body${fig ? " with-figure" : ""}">
        <div>
          <h4>Summary</h4>
          ${hasSummary ? `<div class="summary">${/^\s*</.test(d.summary) ? d.summary : `<p>${d.summary}</p>`}</div>`
                       : `<div class="placeholder">Detailed summary coming soon.</div>`}
          ${results.length ? `<h4 style="margin-top:18px">Key results</h4><ul>${results.map(r => `<li>${r}</li>`).join("")}</ul>` : ""}
        </div>
        ${fig ? `<figure><img src="${esc(fig.src)}" alt="${esc(fig.caption || "")}">${fig.caption ? `<figcaption>${fig.caption}</figcaption>` : ""}</figure>` : ""}
      </div>${wideFigures(d)}`;
}

// Wide figures shown full width under the summary (field `figures`); click opens full size
function wideFigures(d) {
  const figs = (d.figures || []).filter(f => f && f.src);
  if (!figs.length) return "";
  return `
      <div class="detail-figures">${figs.map(f => `
        <figure>
          <a href="${esc(f.src)}" title="Open full size"><img src="${esc(f.src)}" alt="${esc(f.alt || f.caption || "")}" loading="lazy"></a>
          ${f.caption ? `<figcaption>${f.caption}</figcaption>` : ""}
        </figure>`).join("")}
      </div>`;
}

function singleBox(p) {
  return `
    <article class="detail" id="${esc(pubAnchor(p))}">
      <header class="detail-head">
        <div class="year">${p.year}</div>
        <div>
          <span class="tag">${esc(p.type)}</span>
          <h3>${esc(p.title)}</h3>
          <p class="authors">${esc(p.authors)}</p>
          <p class="venue">${esc(p.venue)}</p>
          <div class="links">${pubLinks(p)}</div>
        </div>
      </header>${detailBody(p)}
    </article>`;
}

function groupBox(id, g, members) {
  const years = members.map(p => p.year);
  const span = Math.min(...years) === Math.max(...years) ? `${years[0]}` : `${Math.min(...years)}–${String(Math.max(...years)).slice(2)}`;
  return `
    <article class="detail" id="${esc(id)}">
      <header class="detail-head">
        <div class="year">${span}</div>
        <div>
          <span class="tag">${esc(g.label || "Line of work")} · ${members.length} contributions</span>
          <h3>${esc(g.title)}</h3>
          <p class="authors">${esc(g.authors || "")}</p>
          <ol class="contribs">${members.map(p => `
            <li id="pub-${esc(p.hal || "")}">
              <span class="c-year">${p.year}</span>
              <div>
                <span class="c-type">${esc(p.type)}</span> <span class="c-venue">${esc(p.venue)}</span>
                <span class="c-title">${esc(p.title)}</span>
                ${pubLinks(p) ? `<span class="links">${pubLinks(p)}</span>` : ""}
              </div>
            </li>`).join("")}
          </ol>
        </div>
      </header>${detailBody(g)}
    </article>`;
}

// Task pages: one detailed box per publication, or per group of related publications
function renderTaskDetails(el, task) {
  if (!el) return;
  const pubs = PUBLICATIONS.filter(p => p.task === task).sort(byYear);
  if (!pubs.length) {
    el.innerHTML = `<div class="empty">No publication yet for this task. Results will appear here as they are published.</div>`;
    return;
  }
  const seen = new Set();
  el.innerHTML = pubs.map(p => {
    if (p.group && groups()[p.group]) {
      if (seen.has(p.group)) return "";
      seen.add(p.group);
      return groupBox(p.group, groups()[p.group], pubs.filter(q => q.group === p.group));
    }
    return singleBox(p);
  }).join("");
  // Jump to a publication when the page is opened from a #pub-… link
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}

// Mobile menu
(function () {
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });
})();

// Site-wide view counter (GoatCounter, no cookies). Hidden if the service cannot be reached.
// GoatCounter's own "TOTAL" counter stayed at 0, so the total is also computed as the sum of
// the counters of the site's pages; the larger of the two is shown.
// When adding a page to the site, add its path to PAGES.
(function () {
  const el = document.getElementById("views");
  if (!el || !window.fetch || /^(localhost|127\.)/.test(location.hostname)) return;
  const PAGES = ["/", "/index.html", "/task-1.html", "/task-2.html", "/task-3.html", "/join.html"];
  const count = path => fetch("https://anr-iperfrag.goatcounter.com/counter/" + encodeURIComponent(path) + ".json")
    .then(r => r.ok ? r.json() : { count: "0" })
    .then(d => parseInt(String(d.count).replace(/\D/g, ""), 10) || 0)
    .catch(() => 0);
  Promise.all([count("TOTAL"), ...PAGES.map(count)]).then(([total, ...pages]) => {
    const n = Math.max(total, pages.reduce((a, b) => a + b, 0));
    if (!n) return;
    el.textContent = ` · ${n.toLocaleString("en-GB")} views`;
    el.hidden = false;
  });
})();
