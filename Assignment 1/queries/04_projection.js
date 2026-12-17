// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.customers.find(
  {},
  {
    _id: 0,
    customer_id: 1,
    name: 1,
    city: 1
  }
).toArray());

