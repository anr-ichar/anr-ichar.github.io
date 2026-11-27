#!/usr/bin/env python3
"""Write the publication list, the task-page boxes and the news feed directly into the HTML.

The site still renders these lists with JavaScript when a visitor opens a page, so what
visitors see always comes from assets/publications.js and the NEWS list in index.html.
This script only copies the same content into the HTML files, so that search engines and
browsers without JavaScript can read it.

Run it after editing assets/publications.js or the NEWS list:

    python3 tools/prerender.py
"""
import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
START, END = "<!-- prerendered:start -->", "<!-- prerendered:end -->"


# ---------------------------------------------------------------- reading the JS data

def js_to_json(src):
    """Convert the JS object literals used in this site into JSON text."""
    out, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c == "/" and src.startswith("//", i):            # line comment
            i = src.find("\n", i)
            i = n if i < 0 else i
        elif c == "/" and src.startswith("/*", i):          # block comment
            i = src.index("*/", i) + 2
        elif c in "\"'`":                                   # string literal
            j, buf = i + 1, []
            while src[j] != c:
                if src[j] == "\\":
                    buf.append(src[j + 1]); j += 2
                else:
                    buf.append(src[j]); j += 1
            out.append(json.dumps("".join(buf))); i = j + 1
        elif c.isalpha() or c == "_":                       # identifier / keyword
            j = i
            while j < n and (src[j].isalnum() or src[j] in "_$"):
                j += 1
            word = src[i:j]
            k = j
            while k < n and src[k] in " \t\r\n":
                k += 1
            if k < n and src[k] == ":" and word not in ("true", "false", "null"):
                out.append(json.dumps(word))                # unquoted object key
            else:
                out.append(word)
            i = j
        else:
            out.append(c); i += 1
    text = "".join(out)
    return re.sub(r",(\s*[\]}])", r"\1", text)              # trailing commas


def read_const(src, name):
    """Return the value of `const NAME = ...;` from JS source."""
    m = re.search(r"const\s+" + name + r"\s*=\s*", src)
    if not m:
        return None
    i = m.end(); opener = src[i]; closer = {"[": "]", "{": "}"}[opener]
    depth, j, quote = 0, i, None
    while True:
        ch = src[j]
        if quote:
            if ch == "\\":
                j += 1
            elif ch == quote:
                quote = None
        elif ch in "\"'`":
            quote = ch
        elif ch == "/" and src.startswith("//", j):
            j = src.find("\n", j) - 1
        elif ch == opener:
            depth += 1
        elif ch == closer:
            depth -= 1
            if depth == 0:
                break
        j += 1
    return json.loads(js_to_json(src[i:j + 1]))


# ---------------------------------------------------------------- rendering (mirrors assets/site.js)

def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def pub_links(p):
    return "".join([
        f'<a href="https://hal.science/{p["hal"]}">{p["hal"]}</a>' if p.get("hal") else "",
        f'<a href="https://doi.org/{p["doi"]}">DOI</a>' if p.get("doi") else "",
    ])


def anchor(p):
    return p["group"] if p.get("group") else f'pub-{p.get("hal") or ""}'


def by_year(pubs):
    return sorted(pubs, key=lambda p: -p["year"])   # stable, like Array.sort in the browser


def render_pub_list(pubs):
    items = []
    for p in by_year(pubs):
        badge = (f'<a class="task-badge" href="task-{p["task"]}.html#{esc(anchor(p))}">Task {p["task"]} · details →</a>'
                 if p.get("task") else "")
        items.append(f'''
    <li class="pub">
      <div class="year">{p["year"]}</div>
      <div>
        <span class="tag">{esc(p["type"])}</span>
        <p class="title">{esc(p["title"])}</p>
        <p class="authors">{esc(p["authors"])}</p>
        <p class="venue">{esc(p["venue"])}</p>
        <div class="links">
          {pub_links(p)}
          {badge}
        </div>
      </div>
    </li>''')
    return "".join(items)


def detail_body(d):
    summary = (d.get("summary") or "").strip()
    results = [r for r in (d.get("keyResults") or []) if r]
    fig = d.get("figure") if d.get("figure") and d["figure"].get("src") else None
    if summary:
        body = d["summary"] if re.match(r"\s*<", d["summary"]) else f'<p>{d["summary"]}</p>'
        summary_html = f'<div class="summary">{body}</div>'
    else:
        summary_html = '<div class="placeholder">Detailed summary coming soon.</div>'
    results_html = (f'<h4 style="margin-top:18px">Key results</h4><ul>{"".join(f"<li>{r}</li>" for r in results)}</ul>'
                    if results else "")
    fig_html = ""
    if fig:
        cap = fig.get("caption") or ""
        fig_html = (f'<figure><img src="{esc(fig["src"])}" alt="{esc(cap)}">'
                    + (f"<figcaption>{cap}</figcaption>" if cap else "") + "</figure>")
    return f'''
      <div class="detail-body{" with-figure" if fig else ""}">
        <div>
          <h4>Summary</h4>
          {summary_html}
          {results_html}
        </div>
        {fig_html}
      </div>{wide_figures(d)}'''


def wide_figures(d):
    figs = [f for f in (d.get("figures") or []) if f and f.get("src")]
    if not figs:
        return ""
    items = "".join(f'''
        <figure>
          <a href="{esc(f["src"])}" title="Open full size"><img src="{esc(f["src"])}" alt="{esc(f.get("alt") or f.get("caption") or "")}" loading="lazy"></a>
          {f"<figcaption>{f['caption']}</figcaption>" if f.get("caption") else ""}
        </figure>''' for f in figs)
    return f'''
      <div class="detail-figures">{items}
      </div>'''


def single_box(p):
    return f'''
    <article class="detail" id="{esc(anchor(p))}">
      <header class="detail-head">
        <div class="year">{p["year"]}</div>
        <div>
          <span class="tag">{esc(p["type"])}</span>
          <h3>{esc(p["title"])}</h3>
          <p class="authors">{esc(p["authors"])}</p>
          <p class="venue">{esc(p["venue"])}</p>
          <div class="links">{pub_links(p)}</div>
        </div>
      </header>{detail_body(p)}
    </article>'''


def group_box(gid, g, members):
    years = [p["year"] for p in members]
    span = str(years[0]) if min(years) == max(years) else f"{min(years)}–{str(max(years))[2:]}"
    contribs = "".join(f'''
            <li id="pub-{esc(p.get("hal") or "")}">
              <span class="c-year">{p["year"]}</span>
              <div>
                <span class="c-type">{esc(p["type"])}</span> <span class="c-venue">{esc(p["venue"])}</span>
                <span class="c-title">{esc(p["title"])}</span>
                {f'<span class="links">{pub_links(p)}</span>' if pub_links(p) else ""}
              </div>
            </li>''' for p in members)
    return f'''
    <article class="detail" id="{esc(gid)}">
      <header class="detail-head">
        <div class="year">{span}</div>
        <div>
          <span class="tag">{esc(g.get("label") or "Line of work")} · {len(members)} contributions</span>
          <h3>{esc(g["title"])}</h3>
          <p class="authors">{esc(g.get("authors") or "")}</p>
          <ol class="contribs">{contribs}
          </ol>
        </div>
      </header>{detail_body(g)}
    </article>'''


def render_task(pubs, groups, task):
    mine = by_year([p for p in pubs if p.get("task") == task])
    if not mine:
        return '<div class="empty">No publication yet for this task. Results will appear here as they are published.</div>'
    seen, out = set(), []
    for p in mine:
        gid = p.get("group")
        if gid and gid in groups:
            if gid in seen:
                continue
            seen.add(gid)
            out.append(group_box(gid, groups[gid], [q for q in mine if q.get("group") == gid]))
        else:
            out.append(single_box(p))
    return "".join(out)


def fmt_date(d):
    y, m, dd = map(int, d.split("-"))
    return f'{dd} {date(y, m, dd).strftime("%b")} {y}'


def render_news(news):
    items = []
    for n in sorted(news, key=lambda n: n["date"], reverse=True):
        link = f'<a href="{n["link"]}">{esc(n.get("linkText") or "More")} →</a>' if n.get("link") else ""
        link2 = f'&nbsp;·&nbsp;<a href="{n["link2"]}">{esc(n.get("linkText2") or "More")} →</a>' if n.get("link2") else ""
        items.append(f'''
      <li class="post">
        <time datetime="{n["date"]}">{fmt_date(n["date"])}</time><span class="ptag">{esc(n["tag"])}</span>
        <h3>{esc(n["title"])}</h3>
        <p>{esc(n["text"])}</p>
        {link}
        {link2}
      </li>''')
    return "".join(items)


# ---------------------------------------------------------------- writing into the pages

def fill(html, container_id, content):
    """Put `content` between the prerender markers inside the element with this id."""
    m = re.search(r'<(\w+)[^>]*\bid="' + re.escape(container_id) + r'"[^>]*>', html)
    if not m:
        raise SystemExit(f'id="{container_id}" not found')
    block = f"{START}{content}\n{END}"
    after = html[m.end():]
    if after.startswith(START):
        k = after.index(END) + len(END)
        return html[:m.end()] + block + after[k:]
    return html[:m.end()] + block + after


def main():
    pubs_src = (ROOT / "assets/publications.js").read_text(encoding="utf-8")
    pubs = read_const(pubs_src, "PUBLICATIONS")
    groups = read_const(pubs_src, "GROUPS") or {}

    index = ROOT / "index.html"
    html = index.read_text(encoding="utf-8")
    html = fill(html, "pubs", render_pub_list(pubs))
    html = fill(html, "posts", render_news(read_const(html, "NEWS")))
    index.write_text(html, encoding="utf-8")

    for task in (1, 2, 3):
        page = ROOT / f"task-{task}.html"
        page.write_text(fill(page.read_text(encoding="utf-8"), "details", render_task(pubs, groups, task)),
                        encoding="utf-8")
    print(f"Pre-rendered {len(pubs)} publications, {len(groups)} group(s), news and 3 task pages.")


if __name__ == "__main__":
    main()
