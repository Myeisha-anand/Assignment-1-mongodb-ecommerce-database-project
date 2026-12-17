const c = db.getSiblingDB('healthcare_db').appointments_clean;
printjson(c.aggregate([{$group:{_id:null,appointments:{$sum:1},mean:{$avg:'$waiting_days'},totalDays:{$sum:'$waiting_days'}}}]).toArray());
printjson(c.aggregate([{$group:{_id:'$neighbourhood',appointments:{$sum:1},mean:{$avg:'$waiting_days'},above30:{$sum:{$cond:[{$gt:['$waiting_days',30]},1,0]}}}},{$match:{appointments:{$gte:100}}},{$sort:{mean:-1,_id:1}},{$limit:10}]).toArray());
printjson(c.aggregate([{$bucket:{groupBy:'$waiting_days',boundaries:[0,1,8,16,31,180],default:'other',output:{count:{$sum:1}}}}]).toArray());
