// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.customers.find({ city: "Delhi" }).toArray());

printjson(db.products.find({ price: { $gt: 5000 } }).toArray());

printjson(db.orders.find({ order_status: "Delivered" }).toArray());

printjson(db.orders.find({ total_amount: { $gt: 10000 } }).toArray());

