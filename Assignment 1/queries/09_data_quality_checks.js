// Pre-cleaning checks transcribed from screenshots; read-only.
db = db.getSiblingDB("ecommerce_db");
printjson(db.customers.countDocuments({email: null}));
printjson(db.orders.aggregate([{$group:{_id:"$order_id",count:{$sum:1}}},{$match:{count:{$gt:1}}}]).toArray());
printjson(db.orders.countDocuments({quantity:{$lte:0}}));
printjson(db.orders.countDocuments({order_date:null}));
printjson(db.orders.aggregate([{$lookup:{from:"customers",localField:"customer_id",foreignField:"customer_id",as:"customer_info"}},{$match:{customer_info:{$size:0}}},{$count:"broken_references"}]).toArray());
