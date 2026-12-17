// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.customers.distinct("customer_id").length);

printjson(db.products.distinct("product_id").length);

printjson(db.orders.distinct("order_id").length);

printjson(db.customers.findOne(
  {},
  { _id: 0, customer_id: 1, registration_date: 1 }
));

printjson(db.orders.findOne(
  {},
  { _id: 0, order_id: 1, quantity: 1, order_date: 1, total_amount: 1 }
));

