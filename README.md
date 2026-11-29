# Everything 1.4 search syntax cheat sheet

A searchable, task-organised cheat sheet for the stable [voidtools Everything](https://www.voidtools.com/) 1.4 search syntax. Plain static HTML, CSS and vanilla JS: no npm, no framework, no build step.

**Live site:** `https://<your-github-username>.github.io/everything-cheatsheet/` (after you enable GitHub Pages, see below)

## Features

- Fixed search bar that live-filters every section as you type. Every word must match a row. Press `/` to focus it, `Esc` to clear.
- Autocomplete for real syntax: type `dm:` for date constants, `size:` for size constants, `ext:`, `attributes:`, or the first letters of a function name. Use Up/Down, then Tab or Enter.
- Sidebar linking to each section (a slide-out menu on mobile).
- Click any code snippet to copy it.
- Follows the system light or dark theme. Works on phones.

## Contents

1. Basics: operators, wildcards, exact phrases, grouping, paths and drives
2. Modifiers (`case:`, `regex:`, `wfn:`, `wholeword:`, `path:`, `startwith:`, `endwith:`, `file:`/`folder:`, the `no` prefix)
3. Macros (`audio:` `video:` `pic:` `doc:` `exe:` `zip:`) and character escapes (`quot:` `apos:` `amp:` `lt:` `gt:` ...)
4. Functions by task: location and names, size and dates, inside files, images, music tags, folders, duplicates, attributes
5. Comparison syntax, size constants (`tiny` .. `gigantic` with byte ranges), date syntax and constants
6. About 35 copy-paste recipes
7. Sources

## Gotchas the sheet states up front

- By default **OR binds tighter than AND**: `apple banana | orange` means apple AND (banana OR orange). Group with `< >` to change it.
- **Wildcards match the whole filename.**
- `content:` is not indexed and is slow. Pair it with `ext:`, a folder or a date.
- If regular expressions are enabled globally, wildcards, macros and functions stop working. Use the `regex:` modifier per term instead.
- Everything 1.4 calls the picture macro `pic:`; the newer online docs call it `image:`.

## Accuracy and scope

This sheet targets **Everything 1.4 (stable)**. The main source is the built-in Search Syntax help of Everything 1.4.1 (Help menu), which lists every function, modifier, macro and constant used here. The basics and examples that apply to both versions come from the official pages, fetched on 2026-11-29:

- [Search Syntax](https://www.voidtools.com/en-us/support/everything/search_syntax)
- [Searching in Everything](https://www.voidtools.com/support/everything/searching/)
- [Search Functions](https://www.voidtools.com/en-us/support/everything/search_functions)
- [Search Modifiers](https://www.voidtools.com/en-us/support/everything/search_modifiers)

Those online pages describe Everything **1.5** (an alpha series) and say "Requires Everything 1.5". Syntax that appears only there is left out of the sheet and collected in the "Not in the 1.4 help" section, for example `**`, `sort:`, `length:`, `ancestor:` and the hash functions.

Not verified:

- whether the 1.4 escapes `quot:` / `apos:` / `amp:` need a leading `&` (the help prints them without one; the online docs write `&quot:`)
- drive and path syntax, the OR-before-AND rule and whole-filename wildcard matching come from the online docs, not the 1.4 help text
- sample date values such as `last7days` are built from the patterns in the 1.4 help

If you spot an error, the official docs win.

## Run it locally

Open `index.html` in a browser. Click-to-copy also works from `file://` through a fallback. To test it as GitHub serves it:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000/>.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All the content (static, hand-written) |
| `style.css` | Layout and light/dark theme |
| `app.js` | Filtering, autocomplete, copy, sidebar |

## Deploy to GitHub Pages

1. Create an empty repository named `everything-cheatsheet` on GitHub (no README, no licence).
2. Push this folder to it.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.
4. Wait a minute or two. The site appears at the URL at the top of this file.

## Disclaimer

Unofficial. Everything is a product of voidtools. This sheet is not affiliated with or endorsed by voidtools.
