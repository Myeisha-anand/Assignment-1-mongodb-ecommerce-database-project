**Database Management Systems | MongoDB Projects**

**Repository:** DBMS-075091  

**Repository identifier**: 075091  

**Programme:** PGDM – Big Data Analytics

**Overview**
This academic repository brings together three database management projects that apply MongoDB to business problems in e-commerce and healthcare. The work covers document-oriented data modelling, data preparation, validation, aggregation and business intelligence.

**Project portfolio**

**Project	Business focus	Database**

**Assignment 1**	E-commerce order management	`ecommerce_db`

**Assignment 2**	Patient no-shows and scheduling efficiency	`healthcare_db`

**Group Project**	Olist customer satisfaction and retention	`Olist`

**Assignment 1 – E-commerce Order Management System**

A synthetic e-commerce database designed to demonstrate MongoDB fundamentals, relationships and data preparation.

Collection	Records

Customers	50

Products	20

Orders	150

Total	220

The assignment covers document insertion, filtering, projection, sorting, aggregation, customer–order and product–order relationships using `$lookup`, and correction of data-quality issues. Validation focuses on identifiers, references and document counts.

**Assignment 2 – Healthcare Appointment Analytics**

This project uses the Medical Appointment No Shows dataset to examine missed appointments and booking lead times, supporting healthcare operations and resource planning.

Original dataset: 110,527 appointments; cleaned dataset: 110,521 appointments.
22,314 missed appointments; overall no-show rate: 20.19%.

Average booking lead time: 10.18 calendar days.

81 neighbourhoods represented in the cleaned dataset.

The analysis identifies areas for targeted patient outreach and scheduling improvements. Six invalid records were excluded during preparation. Findings are descriptive rather than causal.

**Group Project – Olist Customer Satisfaction and Retention**

My individual contribution focuses on customer review scores, delivery performance and repeat purchasing in the Brazilian e-commerce dataset.

**Metric	Result**

Orders	99,441

Reviews	99,224

Repeat customers in delivered-order segmentation	3.00%

Negative review rate – late delivery	62.40%

Negative review rate – on-time delivery	12.39%

Average rating – early delivery	4.29/5

Average rating – late delivery	2.27/5

![Olist customer satisfaction dashboard](Group_Project/dashboard/Dashboard.png)
The dashboard highlights the association between delivery performance and customer satisfaction, alongside opportunities to improve repeat purchasing. Delivery summary denominators differ and require reconciliation; three reconstructed aggregation pipelines remain untested. See the validation documentation for details.
**Tools and techniques**

MongoDB Atlas – cloud database management

MongoDB Compass and mongosh – querying, inspection and validation

MongoDB Charts – dashboard development

CSV and JSON – structured data exchange

Aggregation pipelines – `$match`, `$lookup`, `$unwind`, `$group`, `$project`, `$sort` and `$out`

GitHub and Markdown – project organisation and documentation

**Repository organisation**

The two individual assignment folders contain their respective project materials. The `Group_Project/` directory contains `dashboard/`, `data/`, `documentation/`, `output/` and `queries/`, together with a project-specific README.

**Learning outcomes**

Design document-oriented databases and identify relationships between collections.

Prepare and validate datasets before analysis.

Develop MongoDB queries and aggregation pipelines for business questions.

Translate analytical outputs into managerial insights and recommendations.

Document workflows, limitations and execution evidence for reproducibility.


**Dataset sources**

**Assignment 1:** synthetic e-commerce dataset created for academic use.

**Assignment 2:** Medical Appointment No Shows.

**Group Project**: Brazilian E-Commerce Public Dataset by Olist.

External datasets remain subject to their respective source terms. Refer to the individual project documentation for data availability and reproduction instructions. Database credentials are not required to browse this repository and should never be committed.

**Academic note**

Prepared for academic learning in database management and business analytics. AI assistance was used in query drafting, documentation and interpretation; execution evidence and limitations are documented in the respective projects.
