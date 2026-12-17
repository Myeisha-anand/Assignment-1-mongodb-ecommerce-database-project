// Adapted from the supplied query documentation for mongosh scripts.
db = db.getSiblingDB("ecommerce_db");

printjson(db.orders.aggregate([
  {
    $group: {
      _id: "$order_status",
      total_orders: { $sum: 1 },
      total_revenue: { $sum: "$total_amount" }
    }
  },
  {
    $sort: { total_orders: -1 }
  }
]).toArray());

printjson(db.orders.aggregate([
  {
    $group: {
      _id: null,
      total_orders: { $sum: 1 },
      total_revenue: { $sum: "$total_amount" },
      average_order_value: { $avg: "$total_amount" }
    }
  },
  {
    $project: {
      _id: 0,
      total_orders: 1,
      total_revenue: 1,
      average_order_value: 1
    }
  }
]).toArray());

