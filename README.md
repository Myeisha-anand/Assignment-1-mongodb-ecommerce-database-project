# MongoDB Basics & Data Preparation – E-commerce Order Management System

![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248) ![Platform](https://img.shields.io/badge/Platform-MongoDB%20Atlas-00684A) ![Project](https://img.shields.io/badge/Project-Academic-blue)

## Project Overview

This postgraduate academic project demonstrates the use of MongoDB to build and manage a synthetic E-commerce Order Management System. It covers database creation, document insertion, querying, relationships, aggregation, data cleaning and validation.

## Database Details

| Parameter | Details |
| --- | --- |
| Database | `ecommerce_db` |
| Platform | MongoDB Atlas |
| Interface | MongoDB Compass and MONGOSH |
| Total documents | 220 |

## Collections

| Collection | Documents | Purpose |
| --- | ---: | --- |
| `customers` | 50 | Customer information |
| `products` | 20 | Product catalogue |
| `orders` | 150 | Order transactions |
| **Total** | **220** | |

### Collection Structure

- **Customers:** `customer_id`, `name`, `email`, `city`, `registration_date`.
- **Products:** `product_id`, `product_name`, `category`, `price`, `stock`.
- **Orders:** `order_id`, `customer_id`, `product_id`, `quantity`, `order_date`, `order_status`, `total_amount`.

## Relationships

```mermaid
erDiagram
    customers ||--o{ orders : customer_id
    products ||--o{ orders : product_id
```

- Customers (1:M) Orders through `customer_id`.
- Products (1:M) Orders through `product_id`.
- Orders connect customers and products using references.

A referenced data model reduces duplication and simplifies maintenance. MongoDB's `$lookup` aggregation stage retrieves related information when required.

## Technologies Used

- MongoDB Atlas
- MongoDB Compass
- MONGOSH
- JSON
- Microsoft Excel
- Microsoft Word

## MongoDB Operations Demonstrated

1. Database and collection creation.
2. Document insertion.
3. Filtering and projection.
4. Sorting.
5. Aggregation using `$group`, `$sum` and `$avg`.
6. Relationships using `$lookup`.
7. Data cleaning and validation.
8. Unique ID and document count checks.

## Data Generation Rules

| Collection | Rules |
| --- | --- |
| Customers | IDs C001–C050; synthetic names and emails; registration dates in 2024. |
| Products | IDs P001–P020; price = ₹500 + (product number × ₹750); stock = 10 + (product number × 3). |
| Orders | Cleaned IDs ORD-0001–ORD-0150; existing customer and product references; quantities generally 1–5; dates in 2025; total amount = product price × quantity. |

## Data Cleaning

The project intentionally included data-quality issues such as missing values, inconsistent category names, inconsistent city formatting, duplicate identifiers, invalid references and incorrect quantities. The following corrections were documented:

| Collection | Issue | Correction |
| --- | --- | --- |
| customers | Missing email | Restored `customer50@example.com` |
| customers | City written as `new delhi` | Standardised to `New Delhi` |
| products | Trailing whitespace in category | Standardised to `Electronics` |
| orders | Duplicate order ID | Corrected second ID to `ORD-0149` |
| orders | Invalid customer reference `C999` | Corrected to `C049` |
| orders | Quantity was 0 | Corrected to 1 and total to ₹6,500 |
| orders | Missing order date | Restored to 11 June 2025 |

These corrections improve consistency, completeness and relationship integrity. Exact cleaning commands are not reproduced because they were not supplied.

## Example MongoDB Queries

### Access the Database

```javascript
show dbs
use ecommerce_db
db.getName()
show collections
```

### Filtering, Projection and Sorting

```javascript
db.customers.find({ city: "Delhi" })
db.products.find({ price: { $gt: 5000 } })
db.orders.find({ order_status: "Delivered" })
db.customers.find({}, { _id: 0, customer_id: 1, name: 1, city: 1 })
db.customers.find().sort({ name: 1 })
```

### Customer–Order Relationship

```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customer_id",
      foreignField: "customer_id",
      as: "customer_details"
    }
  },
  { $unwind: "$customer_details" },
  {
    $project: {
      _id: 0,
      order_id: 1,
      customer_id: 1,
      customer_name: "$customer_details.name",
      city: "$customer_details.city",
      total_amount: 1,
      order_status: 1
    }
  },
  { $limit: 5 }
])
```

### Aggregation by Order Status

```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$order_status",
      total_orders: { $sum: 1 },
      total_revenue: { $sum: "$total_amount" }
    }
  },
  { $sort: { total_orders: -1 } }
])
```

The monetary totals include orders of every status, including cancelled orders, and should not be interpreted as realised revenue.

## Data Validation

### Document Counts and Unique IDs

```javascript
db.customers.countDocuments()
db.products.countDocuments()
db.orders.countDocuments()

db.customers.distinct("customer_id").length
db.products.distinct("product_id").length
db.orders.distinct("order_id").length
```

The expected counts are 50, 20 and 150 respectively. Distinct ID counts should match document counts, alongside checks that identifiers are present and valid.

### Relationship Integrity

```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customer_id",
      foreignField: "customer_id",
      as: "customer_check"
    }
  },
  {
    $lookup: {
      from: "products",
      localField: "product_id",
      foreignField: "product_id",
      as: "product_check"
    }
  },
  {
    $match: {
      $or: [
        { customer_check: { $size: 0 } },
        { product_check: { $size: 0 } }
      ]
    }
  },
  { $count: "invalid_relationships" }
])
```

An empty result from this pipeline indicates that no orders matched the missing-reference condition. These are validation queries and expected interpretations, not recorded execution results.

## Getting Started

1. Connect MongoDB Compass or MONGOSH to your MongoDB Atlas cluster using your own connection credentials.
2. Select the `ecommerce_db` database.
3. Ensure the three collections contain the project dataset before running the example queries.
4. Run the filtering, aggregation and validation commands in MONGOSH.

Do not commit database passwords or connection strings containing credentials to GitHub.

## Learning Outcomes

- Understanding document-oriented database design.
- Retrieving and transforming data using MongoDB queries.
- Connecting collections through references and aggregation.
- Summarising order data for business analysis.
- Identifying and correcting data-quality issues.
- Validating document counts, identifiers and relationships.

## Scope and Limitations

This is a simplified synthetic dataset intended for academic learning. It does not include separate payment, shipment, returns or discount collections and does not represent actual commercial transactions.

## Conclusion

The project demonstrates how MongoDB can be used to organise e-commerce data, retrieve meaningful information, connect related records and maintain data quality. It provides a practical foundation for NoSQL database management and business analytics.
