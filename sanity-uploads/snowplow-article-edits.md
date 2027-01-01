# Edits for "How do you plow a city?"

These live in Sanity, so they need to be made in the Studio.

## 1. Swap the two GIFs for videos

Delete each GIF from the article and upload the video in its place, with this description between the square brackets.

| Where | File | Before | After | Description |
|---|---|---|---|---|
| After "it works reasonably well" | `snowplow-1.mp4` | 2.6 MB | 0.27 MB | Map of Peterborough with eight numbered plows clearing colour-coded zones as the storm goes on |
| After "a simulated steady storm" | `snowplow-2.mp4` | 0.73 MB | 0.27 MB | 6 plows and 12 plows clearing the same grid side by side, with a chart of how much road each keeps clear |

## 2. Describe the charts

Readers who can't see the pictures currently get nothing for these. Put the text in the `alt`, or between the square brackets.

1. After the "Null Hypothesis" callout (`7fa248ef…`): `Histogram of 131,072 sign flips of the 9 vs 12 plow difference in duration, centred on zero. The observed +0.137 hours sits far out in the right tail, p = 0.0226.`
2. "Total cost, 6 plows vs 9 plows" (`48459295…`): `Histogram of 10,000 sign flips of the 6 vs 9 plow difference in total cost, centred on zero. The observed difference of about -$9,000 is far outside the bell, p = 0.0001.`
3. The confidence intervals (`6227f5f7…`): `Effect sizes with 95% intervals for 6 vs 9, 6 vs 12 and 9 vs 12 plows. Every coverage and cost interval is clear of zero. For plow duration, only 9 vs 12 is.`
4. Kaplan-Meier curves (`8c8a2621…`): `Share of runs not yet complete by step. By step 122, about 10% of 12-plow runs, 33% of 9-plow runs and 60% of 6-plow runs are still unfinished.`

## 3. Small fixes

- "Kaplan Meier Curves" and "Correcting for Multiple Comparisons" use `#####`, which skips two levels. `####` is the next one down.
- Two column headings in the tables are empty.
