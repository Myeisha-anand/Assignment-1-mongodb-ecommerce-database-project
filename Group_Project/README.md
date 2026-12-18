# Olist E-commerce | Customer Satisfaction and Retention

Individual contribution to the DBMS group project using MongoDB Atlas, Compass and MongoDB Charts.

## Objective
Study customer reviews, delivery performance and repeat purchase behaviour to identify opportunities to improve customer experience.

## Dashboard
![Customer satisfaction dashboard](dashboard/Dashboard.png)

## Key findings
- 99,224 reviews; weighted average rating 4.09/5. Four- and five-star reviews account for 77.07%.
- 90,557 one-time and 2,801 repeat customers among customers represented by the delivered-order segmentation (3.00% repeat).
- Late delivery has a 62.40% recorded negative review rate versus 12.39% for on-time delivery and 11.38% for early delivery.
- Average ratings are 4.29 for early, 4.03 for on-time and 2.27 for late delivery.

## Recommendations
Prioritise delayed shipments, proactively communicate revised delivery estimates, and test retention offers for first-time buyers. The results show association, not causation or proven churn.

## Repository structure
- [Dashboard](dashboard/README.md)
- [Data](data/README.md)
- [Documentation](documentation/README.md)
- [Queries](queries/README.md)
- [Outputs](output/README.md)

## Scope
Results are transcribed from existing MongoDB output screenshots. One original aggregation was recovered; three additional pipelines are reconstructed and untested. Raw CSVs were not supplied. The delivery summaries have inconsistent early-delivery counts; see the validation notes before comparing denominators.
