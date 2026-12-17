// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.customers.countDocuments());

printjson(db.products.countDocuments());

printjson(db.orders.countDocuments());

