# Day 29: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                              | Actual observation | Result / repair / retest |
| ----------------------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Initial load: all three objects and their properties appear with accurate status.               | lots of           | failed/typos             |
| One-match query (record exact input): only the intended object appears.                         | Not yet tested     | Not yet tested           |
| Multiple-match query (record exact input): at least two intended objects appear.                | Not yet tested     | Not yet tested           |
| Mixed-case version of a known query: same matches.                                              | Not yet tested     | Not yet tested           |
| Known query with surrounding spaces: same matches.                                              | Not yet tested     | Not yet tested           |
| No-match query after a match: zero rows; old rows removed; helpful status.                      | Not yet tested     | Not yet tested           |
| Submit empty input after filtering: all three objects return.                                   | Not yet tested     | Not yet tested           |
| Submit spaces-only input after filtering: all three objects return.                             | Not yet tested     | Not yet tested           |
| Repeat known/no-match/reset searches: no duplicate or stale rows; source remains three objects. | Not yet tested     | Not yet tested           |
| Function check: returned collection is a new array; original records are unchanged.             | Not yet tested     | Not yet tested           |
| Tab/Enter: visible focus, submit without reload, input remains usable.                          | Not yet tested     | Not yet tested           |
| 320 px and 1280 px: usable controls/results without horizontal scrolling.                       | Not yet tested     | Not yet tested           |
| Console through load/search/reset: no unexpected JavaScript errors.                             | Not yet tested     | Not yet tested           |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
