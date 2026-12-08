# Workshop finder — local: test record

Use your own planned query strings. Run both local and deployed checks; do not copy one set of observations into the other without testing.

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Not yet tested | Not yet tested |
| One-match title fragment (record exact input): exactly the intended workshop. | Not yet tested | Not yet tested |
| Multiple-match title fragment (record exact input): at least two intended workshops. | Not yet tested | Not yet tested |
| Mixed-case known query: same intended results. | Not yet tested | Not yet tested |
| Known query with leading/trailing spaces: same intended results. | Not yet tested | Not yet tested |
| No-match query after matching: no stale rows; helpful zero-result status. | Not yet tested | Not yet tested |
| Empty submit after filtering: all workshops return. | Not yet tested | Not yet tested |
| Spaces-only submit after filtering: all workshops return. | Not yet tested | Not yet tested |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged. | Not yet tested | Not yet tested |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update. | Not yet tested | Not yet tested |
| Accessibility inspection: visible associated label and polite status are present. | Not yet tested | Not yet tested |
| 320 px: readable usable form/results; no horizontal scrolling. | Not yet tested | Not yet tested |
| 1280 px: readable usable form/results; no horizontal scrolling. | Not yet tested | Not yet tested |
| Browser Console through load/search/reset: no unexpected errors. | Not yet tested | Not yet tested |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

## Deployed Pages checks — separate observations

**Actual live URL:** TODO

**Browser/version and date:** TODO

**Source-code commit deployed and tested (hash or URL):** TODO

**Pages source verified:** TODO: `main`, `/ (root)`

**Root landing → mini-project link works:** TODO

Test the actual live `/level1-week6/mini-project/` app after Pages succeeds. A local pass or successful push does not prove the live copy works. Record actual observations below. If code changes later, redeploy and rerun affected checks. Commit/push this record; documentation may create a later commit than the source-code deployment you tested.

| Deployed input/check and expected result | Actual deployed observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Not yet tested | Not yet tested |
| One-match title fragment (record exact input): exactly the intended workshop. | Not yet tested | Not yet tested |
| Multiple-match title fragment (record exact input): at least two intended workshops. | Not yet tested | Not yet tested |
| Mixed-case known query: same intended results. | Not yet tested | Not yet tested |
| Known query with leading/trailing spaces: same intended results. | Not yet tested | Not yet tested |
| No-match query after matching: no stale rows; helpful zero-result status. | Not yet tested | Not yet tested |
| Empty submit after filtering: all workshops return. | Not yet tested | Not yet tested |
| Spaces-only submit after filtering: all workshops return. | Not yet tested | Not yet tested |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged. | Not yet tested | Not yet tested |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update. | Not yet tested | Not yet tested |
| Accessibility inspection: visible associated label and polite status are present. | Not yet tested | Not yet tested |
| 320 px: readable usable form/results; no horizontal scrolling. | Not yet tested | Not yet tested |
| 1280 px: readable usable form/results; no horizontal scrolling. | Not yet tested | Not yet tested |
| Browser Console through load/search/reset: no unexpected errors. | Not yet tested | Not yet tested |

### Deployment follow-through

- Deployment failure and repair, or no deployment issue observed: TODO
- Final documentation pushed and latest Pages status/site checked: TODO
- Known remaining issue, or “no known remaining issue”: TODO
