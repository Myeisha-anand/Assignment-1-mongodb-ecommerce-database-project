# Healthcare Appointment Management — Assignment 2
Patient no-show and appointment scheduling efficiency analysis using MongoDB.

## Overview
110,527 source appointments; 110,521 retained after excluding six invalid records. The cleaned dataset covers 81 neighbourhoods. Overall no-show rate: 20.19%; mean calendar booking lead time: 10.18 days.

## Business problems
1. Identify neighbourhoods with elevated no-show rates and missed appointment volumes to prioritise outreach.
2. Identify neighbourhoods with longer booking lead times to review scheduling capacity.

## Technology
MongoDB Atlas, Compass, mongosh, CSV.

## Repository structure
- `dataset/`: source and import instructions (CSV not redistributed).
- `documentation/`: report, dictionary and cleaning notes.
- `queries/`: reproducible mongosh scripts.
- `results/`: reported summary metrics.
- `screenshots/`: supplied execution evidence, pending privacy review.

## How to reproduce
Download the original CSV from the dataset source, import into `healthcare_db.appointments_raw` using Compass with header names preserved and automatic type detection. Run scripts 01–04 in order in mongosh. Script 02 replaces `appointments_clean`; use a dedicated assignment database. MongoDB 5.0+ required. Review script outputs against the report.

## Findings
Santos Dumont has the highest eligible no-show rate (28.92%); Santa Cecília has the highest eligible mean lead time (21.95 days). Jardim Camburi has 1,465 missed appointments and 1,998 appointments booked more than 30 days ahead. Rankings use a minimum of 100 appointments.

## Limitations and evidence
Historical observational data; neighbourhood is not a verified clinic identifier. No causal inference. Selected screenshots are embedded in the original report; full import and cleaning evidence is not available. Reconstructed scripts have not been run against MongoDB in this session. Review screenshots for credentials and personal details before public upload. Fill in student details in the report.

## Source
[Medical Appointment No Shows](https://www.kaggle.com/datasets/joniarroba/noshowappointments). Verify original licence before redistribution. AI assisted with framing, queries, verification and report preparation.
