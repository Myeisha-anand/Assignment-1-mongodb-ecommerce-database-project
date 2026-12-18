// Select Olist in mongosh before running commands individually.
db.orders.countDocuments();
db.customers.countDocuments();
db.reviews.countDocuments();
db.customers.findOne();
db.reviews.findOne();
db.orders.findOne();
db.customer_segments.find().toArray();
db.delivery_negative_reviews.find().toArray();
db.delivery_satisfaction.find().toArray();
db.review_score_summary.find().toArray();
db.orders.aggregate([{$group:{_id:{$type:"$order_id"},count:{$sum:1}}}]).toArray();
db.reviews.aggregate([{$group:{_id:{$type:"$order_id"},count:{$sum:1}}}]).toArray();
db.orders.countDocuments({$or:[{order_delivered_customer_date:{$in:[null,""]}},{order_estimated_delivery_date:{$in:[null,""]}}]});
db.reviews.countDocuments({review_score:{$nin:[1,2,3,4,5]}});
