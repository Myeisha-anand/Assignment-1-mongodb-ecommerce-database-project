# Data dictionary
| Source field | Meaning / cleaned representation |
|---|---|
| PatientId | Patient identifier; string |
| AppointmentID | Unique appointment identifier; long |
| Gender | Recorded gender category |
| ScheduledDay | Booking timestamp; BSON date |
| AppointmentDay | Appointment date; BSON date |
| Age | Age in years |
| Neighbourhood | Appointment area |
| Scholarship | Welfare indicator |
| Hipertension | Hypertension indicator |
| Diabetes | Diabetes indicator |
| Alcoholism | Alcoholism indicator |
| Handcap | Disability code 0–4 |
| SMS_received | SMS indicator |
| No-show | Yes = missed; No = attended; boolean |
| waiting_days | Derived UTC calendar-day difference |
