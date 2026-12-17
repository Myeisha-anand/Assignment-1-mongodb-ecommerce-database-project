const d = db.getSiblingDB('healthcare_db');
const r = d.appointments_raw;
print('Raw count'); print(r.countDocuments({}));
print('Negative ages'); print(r.countDocuments({Age:{$lt:0}}));
print('Duplicate appointment IDs'); printjson(r.aggregate([{$group:{_id:'$AppointmentID',n:{$sum:1}}},{$match:{n:{$gt:1}}}]).toArray());
