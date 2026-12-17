// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customer_id",
      foreignField: "customer_id",
      as: "customer_details"
    }
  },
  {
    $unwind: "$customer_details"
  },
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
]).toArray());

printjson(db.orders.aggregate([
  {
    $lookup: {
      from: "products",
      localField: "product_id",
      foreignField: "product_id",
      as: "product_details"
    }
  },
  {
    $unwind: "$product_details"
  },
  {
    $project: {
      _id: 0,
      order_id: 1,
      product_id: 1,
      product_name: "$product_details.product_name",
      category: "$product_details.category",
      price: "$product_details.price",
      quantity: 1,
      total_amount: 1
    }
  },
  { $limit: 5 }
]).toArray());

