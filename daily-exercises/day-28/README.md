# Day 28: Render activity objects

**Class:** Wednesday, December 2, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-26/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Save everything. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. In `index.html`, add a meaningful heading, empty list, and polite result-count/status paragraph. Keep external CSS and deferred script links.
2. In `script.js`, create three original fictional activity objects in an array. Use the same properties on every object: `title` string, `topic` string, and `minutes` number.
3. Read an object's properties and explain the difference between the object at index `0` and that object's `.title` value.
4. Define `renderActivities(items)`. Clear the previous rows with `.replaceChildren()` before looping. Use `for...of`, `document.createElement`, `.textContent`, and `.append()` to create fresh rows showing title, topic, and duration with labels. Do not use `innerHTML`.
5. Update the visible count accurately. Render the full array on load. Test repeat rendering and `renderActivities([])`, then restore the normal three-item initial render. An empty collection must remove old rows.
6. Save, open this day's `index.html` in a browser, complete `TESTS.md`, repair/retest, then commit/push and inspect GitHub. No search form is required today.

## Explain your own work

- Your object shape and three fictional records: TODO
- Explain `activities[0]` versus `activities[0].title` using your values: TODO
- Your render function and selected container/status IDs: TODO
- Why clear before looping? TODO
- Actual repeat/empty-array test and how you restored initial display: TODO
- Issue/repair/retest or honest no-issue finding: TODO

## Ready for review

- [ ] Required behavior works in this day's own page.
- [ ] [TESTS.md](TESTS.md) contains actual observations, not prefilled claims.
- [ ] These explanations match your own element/function names and data.
- [ ] Intended changes are committed, pushed, and visible in your public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
