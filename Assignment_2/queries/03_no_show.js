const c = db.getSiblingDB('healthcare_db').appointments_clean;
printjson(c.aggregate([{$group:{_id:'$no_show',count:{$sum:1}}}]).toArray());
const g = {$group:{_id:'$neighbourhood',appointments:{$sum:1},missed:{$sum:{$cond:['$no_show',1,0]}}}};
printjson(c.aggregate([g,{$match:{appointments:{$gte:100}}},{$set:{rate:{$multiply:[100,{$divide:['$missed','$appointments']}]}}},{$sort:{rate:-1,_id:1}},{$limit:10}]).toArray());
printjson(c.aggregate([g,{$sort:{missed:-1,_id:1}},{$limit:10}]).toArray());
