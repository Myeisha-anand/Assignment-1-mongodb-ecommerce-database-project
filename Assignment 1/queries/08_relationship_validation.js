// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.orders.aggregate([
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
]).toArray());

