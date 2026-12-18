# Individual queries

Database: `Olist`. Original segmentation pipeline recovered from Compass Java export and translated to mongosh syntax. Do not rerun the final `$out` stage unless intentionally replacing the summary collection.

## 1. Original customer segmentation
```javascript
db.orders.aggregate([
 {$match:{order_status:"delivered"}},
 {$lookup:{from:"customers",localField:"customer_id",foreignField:"customer_id",as:"customer_info"}},
 {$unwind:"$customer_info"},
 {$group:{_id:"$customer_info.customer_unique_id",total_orders:{$sum:1}}},
 {$group:{_id:{$cond:[{$gt:["$total_orders",1]},"Repeat Customer","One-time Customer"]},customer_count:{$sum:1}}},
 {$out:{db:"Olist",coll:"customer_segments"}}
])
```

## 2. Review score distribution — reconstructed
```javascript
db.reviews.aggregate([{$group:{_id:"$review_score",total_reviews:{$sum:1}}},{$project:{_id:0,review_score:"$_id",total_reviews:1}},{$sort:{review_score:1}}]).toArray()
```

## 3–4. Delivery satisfaction and negative review rate — reconstructed
The following read-only alternative uses calendar-day comparison, delivered orders with valid dates, exact BSON joins and ratings 1–2 as negative. These choices are not confirmed as the original logic. Counts are review-level, not distinct orders. The pipelines have not been executed or verified against stored results.
```javascript
const deliveryBase = [
 {$match:{order_status:"delivered"}},
 {$set:{actual:{$convert:{input:"$order_delivered_customer_date",to:"date",onError:null,onNull:null}},estimated:{$convert:{input:"$order_estimated_delivery_date",to:"date",onError:null,onNull:null}}}},
 {$match:{actual:{$ne:null},estimated:{$ne:null}}},
 {$set:{actualDay:{$dateTrunc:{date:"$actual",unit:"day"}},estimatedDay:{$dateTrunc:{date:"$estimated",unit:"day"}}}},
 {$set:{delivery_status:{$switch:{branches:[{case:{$lt:["$actualDay","$estimatedDay"]},then:"Early"},{case:{$gt:["$actualDay","$estimatedDay"]},then:"Late"}],default:"On-time"}}}},
 {$lookup:{from:"reviews",localField:"order_id",foreignField:"order_id",as:"review"}},
 {$unwind:"$review"},
 {$match:{"review.review_score":{$in:[1,2,3,4,5]}}}
];
// Review-level counts; exact BSON equality joins.
db.orders.aggregate([...deliveryBase,{$group:{_id:"$delivery_status",average_rating:{$avg:"$review.review_score"},review_count:{$sum:1}}}]).toArray();
db.orders.aggregate([...deliveryBase,{$group:{_id:"$delivery_status",total_reviews:{$sum:1},negative_reviews:{$sum:{$cond:[{$lte:["$review.review_score",2]},1,0]}}}},{$set:{negative_review_percentage:{$multiply:[100,{$divide:["$negative_reviews","$total_reviews"]}]}}}]).toArray();
```
