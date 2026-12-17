const d = db.getSiblingDB('healthcare_db');
// Replaces appointments_clean. Run only in the assignment database.
d.appointments_raw.aggregate([
{$set:{scheduled_date:{$convert:{input:'$ScheduledDay',to:'date',onError:null,onNull:null}},appointment_date:{$convert:{input:'$AppointmentDay',to:'date',onError:null,onNull:null}},age:{$convert:{input:'$Age',to:'int',onError:null,onNull:null}}}},
{$match:{scheduled_date:{$ne:null},appointment_date:{$ne:null},age:{$gte:0},'No-show':{$in:['Yes','No']}}},
{$set:{waiting_days:{$dateDiff:{startDate:'$scheduled_date',endDate:'$appointment_date',unit:'day',timezone:'UTC'}}}},
{$match:{waiting_days:{$gte:0}}},
{$project:{_id:0,patient_id:{$toString:'$PatientId'},appointment_id:{$toLong:'$AppointmentID'},gender:'$Gender',scheduled_date:1,appointment_date:1,age:1,neighbourhood:'$Neighbourhood',scholarship:'$Scholarship',hypertension:'$Hipertension',diabetes:'$Diabetes',alcoholism:'$Alcoholism',handicap:'$Handcap',sms_received:'$SMS_received',no_show:{$eq:['$No-show','Yes']},waiting_days:1}},
{$out:'appointments_clean'}]);
print(d.appointments_clean.countDocuments({}));
