# Everything 1.4 cheat sheet

Static, searchable cheat sheet for the voidtools Everything 1.4 (stable) search syntax.
Plain HTML/CSS/vanilla JS. No npm, no build tools.

## Files

- `index.html`: all hand-written content
- `style.css`: flat README-like look, follows system light/dark
- `app.js`: live filter, autocomplete, click-to-copy, sidebar
- `README.md`, `.gitignore` (`.vscode/`)

## Rules

- Don't commit or push unless asked. The owner pushes.
- Don't name other people in repo files.
- Look: plain README, not a flashy modern site. The CSS only needs to look like a GitHub doc.
- Scope is 1.4 only. 1.5-only items (`**`, `sort:`, `length:`, `ancestor:`, `distinct:`, hash functions, `!=`/`==`, `&vert:` `&excl:` `&sp:`, `image:`) live only in the "Not in the 1.4 help" section.
- Linting is VS Code's built-in checks only (no npm tooling).

## Sources

- Built-in Search Syntax help of Everything 1.4.1 (functions, modifiers, macros, size/date constants).
- Official pages, fetched 2026-11-29 (they describe 1.5): voidtools.com support pages for search_syntax, searching, search_functions, search_modifiers.

## Verified on Everything 1.4.1.1032

Tested with `D:\dev\tools\es\es.exe`. Pass each term as a separate argument, `|` included, because an argument containing a space is treated as a quoted phrase.

- OR binds tighter than AND (`a b | c` means a AND (b OR c)).
- `quot:` `apos:` `amp:` `#97:` `#x61:` work WITHOUT `&`; `&quot:` etc. match nothing. `lt:`/`gt:` can't be tested (names can't contain them).
- Drive/path syntax and whole-filename wildcards work as the page says.
- `dm:7days` fails; use `dm:last7days`. Units must be plural. Locale-ordered dates only follow the Windows short-date format, so prefer ISO.

## Test status

- Headless Edge: filter, autocomplete, sidebar toggle, light and dark render.
- Confirmed by owner in a real browser: click-to-copy and phone layout (DevTools device mode).

## Decisions

- The look stays as is.
- No separate 1.5 page. The project stays 1.4-only.
- Nothing committed yet.
