# 13. Industry Knowledge Catalog

This document serves as the foundational, seed knowledge base for the **Business Discovery Engine**. Rather than relying entirely on a generic Large Language Model to dynamically recall how specific industries operate, this curated catalog provides a structured, high-density, and deterministic knowledge base that our platform can reason over.

By establishing these domain boundaries, core workflows, and architectural anchors, our engine can instantly map a vague user prompt (e.g., *"I want to build a school management system"*) to explicit business realities, systemic pain points, and cross-platform integrations within 60 seconds.

---

## 1. Education (K-12 & Higher Ed)

### Core Business Goal
To deliver, measure, and optimize structured learning experiences, maintain rigorous regulatory and academic compliance, foster seamless stakeholder communication (students, teachers, parents, admins), and ensure steady enrollment and tuition revenue collection.

### Typical Actors
* **Administrative Staff:** Registrars, Admissions Officers, Academic Deans, Financial Officers, Attendance Clerks.
* **Educators:** Classroom Teachers, Professors, Tutors, Special Education Coordinators.
* **Learners:** Students (K-12 or Higher Ed).
* **Supporters:** Parents, Guardians, Alumni, Corporate Sponsors.

### Core Workflows
1.  **Admissions & Enrollment Pipeline:** Application submission $
ightarrow$ Document verification $
ightarrow$ Class placement $
ightarrow$ Fee calculation $
ightarrow$ Student ID provisioning.
2.  **Academic Lifecycle Management:** Curriculum mapping $
ightarrow$ Timetable & scheduling generation $
ightarrow$ Daily attendance tracking $
ightarrow$ Gradebook entry $
ightarrow$ Report card compilation.
3.  **Tuition & Fee Collection:** Billing run generation $
ightarrow$ Payment gateway routing $
ightarrow$ Financial aid/scholarship deduction $
ightarrow$ Invoice generation $
ightarrow$ Dunning for overdue accounts.

### Common Pain Points
* **Fragmented Data Silos:** Student records, daily attendance, and financial tracking live in completely separate legacy systems, requiring manual reconciliation.
* **Communication Friction:** Heavy reliance on chaotic email threads, printed paper notices, and disjointed third-party apps to keep parents informed.
* **Regulatory & Compliance Headaches:** Compiling dense annual reports for government education boards regarding attendance metrics, demographic breakdowns, and grading curves is labor-intensive and error-prone.

### Typical Integrations
* **Payment Gateways:** Stripe, PayPal, Razorpay (for tuition and fee collection).
* **Learning Management Systems (LMS):** Moodle, Canvas, Google Classroom (via LTI protocols).
* **Communication Platforms:** Twilio (SMS alerts), SendGrid (email automation), Zoom/Teams (virtual classrooms).

---

## 2. Healthcare (Clinics & Hospitals)

### Core Business Goal
To maximize patient health outcomes through high-fidelity clinical documentation, maximize operational throughput (bed/room/doctor utilization), and execute accurate, compliant medical billing and insurance processing.

### Typical Actors
* **Clinical Staff:** General Practitioners, Specialists, Nurses, Laboratory Technicians, Pharmacists.
* **Administrative Staff:** Front Desk Receptionists, Medical Schedulers, Medical Billers, Medical Coders, Compliance Officers.
* **Patients:** Individuals seeking care, family proxies.

### Core Workflows
1.  **Patient Encounter Lifecycle:** Appointment scheduling $
ightarrow$ Patient check-in & intake forms $
ightarrow$ Triage/Vitals recording $
ightarrow$ Physician consultation & Electronic Health Record (EHR) charting.
2.  **Digital Prescription & Order Management:** Medication entry $
ightarrow$ Drug-drug interaction screening $
ightarrow$ E-Prescription transmission to external pharmacies / Internal stock deductions.
3.  **Medical Billing & Claims Cycle:** Medical coding (ICD-10, CPT) $
ightarrow$ Claim generation $
ightarrow$ Insurance clearinghouse submission $
ightarrow$ Adjudication/Remittance advice processing $
ightarrow$ Patient balance billing.

### Common Pain Points
* **Physician Burnout via Documentation:** Excessive time spent typing unstructured narrative notes into rigid EHR fields instead of treating patients.
* **High No-Show Rates:** Inefficient appointment confirmation workflows leading to idle clinical resources and lost operational revenue.
* **Claim Denials & Billing Inefficiencies:** Improper medical coding or missing insurance verification details leading to high insurance claim rejection rates and delayed cash flow.

### Typical Integrations
* **Insurance Clearinghouses:** Change Healthcare, Availity (for real-time eligibility checks and claim submissions).
* **Medical Imaging Protocols:** PACS/DICOM viewers (for X-Rays, MRIs).
* **National Drug Databases:** Lexicomp, First Databank (for automated drug interaction and allergy alerts).

---

## 3. Retail (E-Commerce & Brick-and-Mortar)

### Core Business Goal
To maximize gross merchandising value (GMV), optimize inventory turnover ratios, reduce customer acquisition costs (CAC), and build high customer lifetime value (LTV) through omni-channel fulfillment.

### Typical Actors
* **Store Operators:** Cashiers, Store Managers, Inventory Clerks, Loss Prevention Officers.
* **Digital Operators:** E-commerce Managers, Digital Marketers, Customer Support Agents.
* **Customers:** Guest shoppers, registered loyalty members, wholesale buyers.

### Core Workflows
1.  **Omni-channel Order Fulfillment:** Order placement (online or POS) $
ightarrow$ Real-time inventory allocation $
ightarrow$ Warehouse pick-pack-ship routine or Buy-Online-Pick-Up-In-Store (BOPIS) routing.
2.  **Inventory Lifecycle Management:** Purchase Order (PO) generation $
ightarrow$ Supplier receiving $
ightarrow$ Barcode/RFID scanning $
ightarrow$ Dynamic stock level reorder triggering.
3.  **Customer Loyalty & Retention:** Profile tracking $
ightarrow$ Points calculation per transaction $
ightarrow$ Targeted behavior-based discount engine execution.

### Common Pain Points
* **Phantom Inventory & Stockouts:** Mismatches between physical stock and e-commerce inventory quantities leading to accidental overselling or lost sales.
* **High Return Rates:** Costly reverse logistics and restocking processes for returned items, particularly in apparel retail.
* **Fragmented Customer Profiles:** Inability to unify a customer's online browsing history with their physical in-store purchasing patterns.

### Typical Integrations
* **Point of Sale (POS) Hardware:** Square, Clover, Shopify POS.
* **Shipping & Carriers:** ShipStation, FedEx, UPS, DHL APIs (for real-time rate calculation and tracking labels).
* **E-Commerce Frontends:** Shopify, WooCommerce, Magento APIs.

---

## 4. Restaurant (QSR & Full Service)

### Core Business Goal
To optimize table turnover and ticket size, manage highly perishable raw material inventory, reduce food waste, and orchestrate synchronous coordination between front-of-house (FOH) and back-of-house (BOH).

### Typical Actors
* **Front-of-House (FOH):** Hosts, Servers, Bartenders, Cashiers.
* **Back-of-House (BOH):** Head Chefs, Line Cooks, Prep Cooks, Dishwashers.
* **Management & Supply:** Restaurant Managers, F&B (Food & Beverage) Directors, Supplier Delivery Drivers.
* **Diners:** In-house guests, takeaway customers, delivery app users.

### Core Workflows
1.  **Order-to-Table Pipeline:** Table mapping/reservation $
ightarrow$ Order capture (handheld POS/Kiosk) $
ightarrow$ Split routing to Kitchen Display System (KDS) and Bar printer $
ightarrow$ Food preparation status alerts $
ightarrow$ Meal expediting.
2.  **Perishable Inventory Control:** Ingredient recipe mapping $
ightarrow$ Automated POS-driven ingredient depletion $
ightarrow$ Variance analysis (theoretical vs. actual stock) $
ightarrow$ Vendor replenishment.
3.  **Settle & Reconcile:** Multi-way ticket splitting $
ightarrow$ Tip allocation tracking $
ightarrow$ End-of-night cash drop and shift reconciliation.

### Common Pain Points
* **Kitchen Order Bottlenecks:** Poor ticket pacing causing front-of-house orders to flood the kitchen simultaneously, leading to delayed preparation and cold food.
* **Extreme Margin Compression:** Fluctuating ingredient costs coupled with high commissions (up to 30%) taken by third-party delivery aggregates.
* **High Employee Turnover:** Constant shifting of waitstaff and kitchen crews, resulting in massive onboarding overhead and frequent ordering mistakes.

### Typical Integrations
* **Third-Party Delivery Aggregators:** DoorDash, UberEats, Grubhub (via middleware like Otter or Deliverect).
* **Kitchen Display Systems (KDS):** Toast, Lightspeed, custom Android/iPad display nodes.
* **Accounting Frameworks:** QuickBooks Online, Xero (for nightly sales and payroll sync).

---

## 5. Gym & Fitness (Studios & Wellness Centers)

### Core Business Goal
To drive recurring monthly subscription revenue, maximize class capacity utilization, minimize member churn, and maximize secondary spend (personal training, retail, supplements).

### Typical Actors
* **Facility Personnel:** Front Desk Specialists, Gym Managers, Membership Sales Agents.
* **Fitness Professionals:** Personal Trainers, Group Class Instructors, Nutritionists.
* **Members:** Casual gym-goers, class enthusiasts, personal training clients.

### Core Workflows
1.  **Subscription & Membership Onboarding:** Plan selection $
ightarrow$ Digital waiver/liability signing $
ightarrow$ Autopay credit card tokenization $
ightarrow$ Physical/Digital access token generation (RFID/QR code).
2.  **Capacity & Class Scheduling:** Instructor assignment $
ightarrow$ Maximum slot allocation $
ightarrow$ Real-time member booking/waitlist processing $
ightarrow$ Automated attendance check-in via mobile app scanning.
3.  **Churn Prevention Pipeline:** Idle member detection (no check-ins for 14 days) $
ightarrow$ Automated re-engagement drip trigger $
ightarrow$ Retargeting offer or automated feedback survey.

### Common Pain Points
* **Subscription Delinquency:** Failed recurring credit card payments due to expiration or insufficient funds, requiring aggressive collection tasks.
* **Underutilized Class Schedules:** Paying instructors for group classes that only have 2 or 3 participants due to poor scheduling or visibility.
* **Trainer Schedule Coordination:** Manual handling of personal trainer cancellations, client reschedules, and compensation tracking.

### Typical Integrations
* **Access Control Hardware:** Door controller systems (Brivo, Kisi) via webhooks to allow 24/7 entry upon valid active subscription.
* **Subscription Billing Engines:** Stripe Billing, Merchant Warehouse (for robust automated recurring card retry logic).
* **Marketing Automation:** HubSpot, ActiveCampaign (for trigger-based churn alerts).

---

## 6. Manufacturing (Discrete & Process)

### Core Business Goal
To maximize Overall Equipment Effectiveness (OEE), minimize Cost of Goods Sold (COGS), prevent unscheduled machine downtime, and maintain rigorous quality control across assembly lines.

### Typical Actors
* **Operations Personnel:** Plant Managers, Production Schedulers, Assembly Line Workers.
* **Quality & Maintenance:** Quality Assurance (QA) Inspectors, Maintenance Engineers, Tooling Specialists.
* **Supply Chain:** Procurement Officers, Materials Managers, Shipping Coordinators.

### Core Workflows
1.  **Bill of Materials (BOM) & Work Order Execution:** Raw material explosion based on BOM $
ightarrow$ Machine allocation $
ightarrow$ Work Order generation $
ightarrow$ Raw material staging $
ightarrow$ Finished good production.
2.  **Quality Assurance Sampling:** Inline production milestone inspection $
ightarrow$ Defect log tracking $
ightarrow$ Pass/Fail evaluation $
ightarrow$ Quarantine routing for failed batches.
3.  **Preventive & Corrective Maintenance:** Machine runtime threshold monitoring $
ightarrow$ Automated maintenance ticket generation $
ightarrow$ Spare part inventory allocation $
ightarrow$ Technical sign-off.

### Common Pain Points
* **Material Stockouts Causing Line Downtime:** Missing a single low-cost component can stall an entire multimillion-dollar production line.
* **Inaccurate Cost Estimation:** Inability to accurately track variable overheads (energy usage, labor variances, scrap rates) leading to mispriced finished goods.
* **Paper-Based Floor Tracking:** Reliance on clipboards and manual logs to monitor production progress, leading to delayed metrics and retroactively entered data.

### Typical Integrations
* **Industrial IoT (IIoT) / SCADA Systems:** KEPServerEX, Ignition (for direct machine telemetry, error codes, and cycle counts).
* **Enterprise Resource Planning (ERP):** SAP S/4HANA, Oracle NetSuite (for high-level finance, sales orders, and asset tracking).
* **CAD / PLM Systems:** SolidWorks, Autodesk Fusion 360 (for synchronizing Bill of Materials).

---

## 7. Logistics & Warehousing

### Core Business Goal
To minimize cost-per-mile and dock-to-stock cycle times, maximize cube utilization within warehouses, optimize fleet routing, and guarantee end-to-end supply chain visibility.

### Typical Actors
* **Warehouse Operations:** Warehouse Managers, Forklift Operators, Pick-Pack Clerks, Receiving Clerks.
* **Transportation Staff:** Fleet Dispatchers, Commercial Truck Drivers, Freight Brokers.
* **External Stakeholders:** Consignees, Customs Brokers, Third-Party Logistics (3PL) Clients.

### Core Workflows
1.  **Inbound Receiving & Put-away:** Trailer dock scheduling $
ightarrow$ Unloading $
ightarrow$ Cross-reference with Purchase Order $
ightarrow$ Barcode scanning $
ightarrow$ WMS-directed optimal bin location put-away.
2.  **Order Picking & Consolidation:** Batch/Wave picking strategy calculation $
ightarrow$ Handheld RF terminal direction $
ightarrow$ Sorting lane consolidation $
ightarrow$ Packing box volume optimization.
3.  **Outbound Freight & Dispatch:** Load planning $
ightarrow$ Carrier rate negotiation $
ightarrow$ Bill of Lading (BOL) generation $
ightarrow$ Real-time GPS/ELD route tracking $
ightarrow$ Electronic Proof of Delivery (ePOD) capture.

### Common Pain Points
* **Warehouse Congestion & Inefficiency:** Poorly mapped layouts resulting in picking clerks walking long, redundant paths to fulfill a single order.
* **Lack of Real-Time Freight Tracking:** Constant back-and-forth communication check-calls with drivers to discover the exact location of high-value cargo.
* **Demurrage & Detention Fees:** Delayed loading/unloading operations at cargo docks triggering costly penalties from shipping carriers.

### Typical Integrations
* **Electronic Logging Devices (ELD) & Telematics:** Samsara, Motive (for truck engine diagnostics, GPS coordinates, and driver hours-of-service compliance).
* **Address & Route Verification:** Google Maps Matrix API, HERE Technologies (for commercial-grade truck routing restrictions).
* **EDI Clearinghouses:** SPS Commerce, OpenText (for mandatory EDI 850/856/210 corporate business documents).

---

## 8. Real Estate (Property Management & Brokerage)

### Core Business Goal
To maximize occupancy and rental yield rates, streamline property transaction cycles, reduce manual maintenance costs, and manage a highly mobile agent network.

### Typical Actors
* **Commercial & Residential Agents:** Listing Agents, Buying Agents, Independent Brokers.
* **Property Operations:** Property Managers, Maintenance Contractors, Leasing Agents.
* **Consumers:** Tenants, Property Owners, Prospective Homebuyers.

### Core Workflows
1.  **Leasing Lifecycle:** Property listing publication $
ightarrow$ Tenant lead vetting $
ightarrow$ Automated background/credit screening $
ightarrow$ Digital lease document signing $
ightarrow$ Security deposit collection.
2.  **Maintenance Dispatch & Resolution:** Tenant portal work order submission $
ightarrow$ Urgent triage triage parsing $
ightarrow$ Preferred external vendor dispatch $
ightarrow$ Invoice approval $
ightarrow$ Charge back to property owner ledger.
3.  **Real Estate Transaction Management:** Deal pipeline tracking $
ightarrow$ Escrow tracking documentation checklist fulfillment $
ightarrow$ Multi-party commission split calculation upon closing.

### Common Pain Points
* **Delayed Maintenance Handling:** Slow vendor dispatch resulting in unchecked property damage (e.g., water leaks) and tenant turnover.
* **Disorganized Listing Syndication:** Manually updating listings across dozens of home buying websites (Zillow, Redfin, Trulia), leading to outdated availability and pricing.
* **Complex Commission Calculations:** Spending days calculating layered, tier-based commission splits between teams, brokerages, and field agents.

### Typical Integrations
* **Property Listing Feeds:** MLS (Multiple Listing Service) via RESO Web API protocols.
* **Tenant Screening API:** TransUnion SmartMove, Experian (for automated credit, eviction, and criminal history checks).
* **Digital Signature Engines:** DocuSign, HelloSign APIs (for legally binding lease and disclosure documents).

---

## 9. Finance (Wealth Management & Lending)

### Core Business Goal
To optimize risk-adjusted returns on assets, accelerate loan underwriting turnaround times, reduce loan default rates, and maintain adherence to stringent anti-money laundering (AML) and know-your-customer (KYC) regulations.

### Typical Actors
* **Financial Advisors & Underwriters:** Wealth Managers, Loan Officers, Credit Analysts, Compliance Officers.
* **Operations Personnel:** Risk Managers, Back-Office Account Processors.
* **Clients:** Borrowers, Retail Investors, High-Net-Worth Individuals.

### Core Workflows
1.  **Automated Loan Underwriting:** Digital application intake $
ightarrow$ Identity verification (KYC) $
ightarrow$ Bank statement financial data aggregation $
ightarrow$ Automated credit scoring engine check $
ightarrow$ Conditional approval generation.
2.  **Portfolio Rebalancing & Advice:** Investor risk profile parsing $
ightarrow$ Asset allocation calculation $
ightarrow$ Trade execution order processing $
ightarrow$ Quarterly performance reporting.
3.  **Compliance Monitoring:** Transaction log tracking $
ightarrow$ Rule-based anomaly detection (e.g., structuring checks) $
ightarrow$ Automated Suspicious Activity Report (SAR) draft assembly.

### Common Pain Points
* **Slow Underwriting Cycles:** Manual collection of paper documents (pay stubs, tax returns), extending simple loan approvals across weeks instead of minutes.
* **Evolving Compliance Overhead:** Keeping up with ever-changing regulations across different geographic borders without manually rewriting software code rules.
* **Fragmented Financial Data:** Clients holding multiple accounts across distinct platforms, making it difficult to analyze their complete net-worth and risk posture.

### Typical Integrations
* **Financial Aggregators:** Plaid, Yodlee (for instant, secure, read-only access to customer bank account transaction histories).
* **Credit Bureaus:** Equifax, Experian, TransUnion APIs (for pull-based credit report retrieval).
* **KYC/AML Verification:** Persona, Jumio (for biometric identity document validation and global watch-list scanning).

---

## 10. Hospitality (Hotels & Resorts)

### Core Business Goal
To maximize Revenue Per Available Room (RevPAR) and Average Daily Rate (ADR) through dynamic pricing, while ensuring a highly personalized guest experience that secures direct return bookings.

### Typical Actors
* **Front-of-House:** Front Desk Agents, Concierges, Bellhops, Night Auditors.
* **Back-of-House:** Housekeeping Inspectors, Maintenance Engineers, Food & Beverage Staff.
* **Corporate:** Revenue Managers, General Managers, Corporate Sales Coordinators.
* **Guests:** Leisure travelers, corporate business travelers, event attendees.

### Core Workflows
1.  **Reservation & Channel Distribution:** Channel manager syncs room inventory to online travel sites $
ightarrow$ Booking received $
ightarrow$ Central Reservation System (CRS) holds room $
ightarrow$ Property Management System (PMS) assigns room.
2.  **Guest Check-In & Service Delivery:** Digital registration card confirmation $
ightarrow$ Room key encoding (RFID/Mobile Bluetooth Key) $
ightarrow$ Real-time housekeeping room cleaning status updates.
3.  **Folio Billing & Night Audit:** Daily room rate posting $
ightarrow$ Cross-department incidental charging (Spa, Restaurant) $
ightarrow$ Automated end-of-day system backup and balance reconciliation.

### Common Pain Points
* **Overbookings & Inventory Desynchronization:** Delays in updating inventory across travel channels (e.g., Booking.com vs. Expedia), causing double-booked rooms during peak seasons.
* **Housekeeping-to-Front-Desk Coordination Gaps:** Front desk checking guests into rooms that have not yet been cleaned or cleared by housekeeping supervisors.
* **High Acquisition Fees from OTAs:** Online Travel Agencies taking massive commissions (15% to 25%), depressing net margins per room night.

### Typical Integrations
* **Channel Managers:** SiteMinder, RateGain (for real-time pricing and inventory distribution across OTAs).
* **Door Lock Hardware:** ASSA ABLOY, Saflok (for encoding physical keycards or sending BLE mobile access keys).
* **Point-of-Sale Infrastructure:** Integrated Restaurant and Spa POS systems for automated direct guest folio charging.
