# Data validation

Orders: 99,441; customers: 99,441; reviews: 99,224. Review summary counts sum to 99,224. The invalid score query returned zero. Missing/empty delivery date query returned 2,965. See [validation screenshot](../output/data_validation.png).

## Reconciliation
- Negative review summary totals 99,224; satisfaction summary totals 96,359.
- Early counts differ by 2,865 (91,523 versus 88,658). Late and on-time counts agree across summaries.
- The missing-date count of 2,965 is not equal to this difference. Original delivery pipelines are unavailable, so the cause cannot be established. Do not assume missing dates were classified as early.
- The negative-review counts sum to 14,575, matching the overall count of ratings 1–2, but the original definition and join logic are not independently verified.
- Mixed BSON identifiers, multiple reviews per order and differing filters can affect results. No full join integrity check was performed.
- Customer segmentation is restricted to delivered orders; it is not a lifetime retention or churn measure.
