# Data dictionary

Types below reflect observed samples or type checks, not a complete schema scan.

| Collection | Field | Type / meaning |
|---|---|---|
| All | `_id` | MongoDB ObjectId in source samples |
| orders | `order_id` | string or binary UUID; order identifier |
| orders | `customer_id` | string in sample; customer reference |
| orders | `order_status` | string; fulfilment status |
| orders | `order_purchase_timestamp`, `order_approved_at` | string timestamps in sample |
| orders | `order_delivered_carrier_date` | string timestamp in sample |
| orders | `order_delivered_customer_date`, `order_estimated_delivery_date` | string timestamps in sample; actual and promised delivery |
| customers | `customer_id` | string in sample; order-level customer identifier |
| customers | `customer_unique_id` | UUID in sample; persistent buyer identifier |
| customers | `customer_zip_code_prefix` | numeric in sample |
| customers | `customer_city`, `customer_state` | strings |
| reviews | `review_id` | string in sample |
| reviews | `order_id` | string or binary; order reference |
| reviews | `review_score` | numeric rating 1–5 |
| reviews | `review_creation_date`, `review_answer_timestamp` | string timestamps in sample |
| review_score_summary | `review_score`, `total_reviews` | rating and count |
| customer_segments | `_id`, `customer_count` | segment label and count |
| delivery_satisfaction | `_id`, `average_rating`, `total_orders` | delivery label, mean rating and recorded count |
| delivery_negative_reviews | `_id`, `total_reviews`, `negative_reviews`, `negative_review_percentage` | delivery label, counts and percentage |
