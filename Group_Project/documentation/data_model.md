# Logical data model

```mermaid
erDiagram
 customers ||--o{ orders : customer_id
 orders ||--o{ reviews : order_id
```

Relationships are logical, not verified cardinality constraints. `customer_unique_id` groups repeat buyers across order-level customer records. Orders and reviews join through `order_id`; mixed BSON types can prevent matching. Four summary collections supply the dashboard. Multiple reviews per order may affect aggregation grain.
