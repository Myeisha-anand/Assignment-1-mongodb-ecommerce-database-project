# Data preparation and cleaning log

| Observation | Count / evidence | Handling |
|---|---|---|
| Missing or empty actual/estimated delivery dates | 2,965 orders | Exclude from date-based analysis in reconstructed pipeline |
| Mixed order identifier types | orders: 97,785 strings, 1,656 binary; reviews: 97,574 strings, 1,650 binary | Check join compatibility; no conversion confirmed |
| Review score outside 1–5 | 0 matched validation query | Retain valid scores |
| Dates stored as strings in samples | Compass sample | Convert to dates in reconstructed pipeline |

Original cleaning history was not available. These are observed checks and proposed handling rules, not a claim that source records were changed.
