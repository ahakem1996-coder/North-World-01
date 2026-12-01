# North World Transport Management

The transport management application is independent of the legacy inventory transfer planner.

## Local setup

Requirements: Node.js 20.19+ and PostgreSQL 14+.

1. Create a PostgreSQL database and copy `.env.example` to `.env` in this project root.
2. Set `DATABASE_URL` and a random `SESSION_SECRET` of at least 32 characters. Keep real credentials out of source control.
3. From `server/`, run `npm ci`, `npm run prisma:generate`, and `npm run prisma:migrate`.
4. Run `npm start` from `server/`, then open `http://localhost:4000`. Create the first administrator with a password of at least 12 characters.

Express serves the browser interface from `client/` and the API from the same origin. User accounts and operational records are stored in PostgreSQL.

## Render and Supabase

`render.yaml` configures a Render web service. Create a Supabase PostgreSQL project, then add its connection string as the `DATABASE_URL` secret in Render. The blueprint generates `SESSION_SECRET` and binds the service to `0.0.0.0`. Use an always-on paid plan for operational use; a free instance may sleep.

## Manual data entry and integrations

Administrators can enter clearance details and attach supporting clearance and transport-document files (PDF, JPG, or PNG; up to four files and 8 MB total per entry). Attachments are stored in PostgreSQL and can be downloaded from the clearance results and document archive. Uploaded files and manually entered document references are not verified by Fasah or other government platforms; the application does not issue government documents.

When issuing a customer invoice from trips, administrators can enter an empty-return invoice number and the supplier invoice total on the corresponding trip row. The total is added as a separate invoice line and taxed using the customer invoice rate, matching the clearance-cost treatment.

The Empty Return screen also accepts a text-based appointment ticket PDF and its invoice PDF together (up to 5 MB per file and 8 MB total). It extracts appointment, container, invoice, date, and amount fields for review; scanned PDFs are not OCR-processed. The appointment and invoice container numbers must match. Reference differences are flagged for review, and saved invoices can only be linked to an unbilled port trip whose container matches the invoice. Select the appointment's company from the registered companies; it is filled from a matching trip when available and stored as a company link. A matching driver's name is filled from the driver's phone number. The supplier invoice total is added once as a separate customer-invoice line and taxed at the customer invoice rate.

Company-linked empty return records appear in the report and document archive, where they can be searched and filtered by company and appointment date. The report Excel export includes a separate worksheet for these appointments and invoices.

The operations reports also include a company trip summary with route, container, customs-clearance date, and actual empty-return date. Each trip row provides download links for all associated PDF attachments from clearance, transport documents, trip expenses, and linked empty-return records.

Clearance records can be edited from search results until they are linked to a trip. Editing preserves existing attachments unless new ones are added, and still requires official-proof confirmation for a cleared status. The clearance screen exports all records to an Arabic Excel workbook, or only records matching the current declaration/container search.

Administrators can upload a text-based Fasah appointment confirmation PDF (up to 5 MB and 5 pages). The server extracts booking, vehicle, driver, entry, and exit fields locally; the administrator reviews and confirms them before the appointment and source PDF are saved. Scanned PDFs are not OCR-processed. Appointment tickets are stored separately and do not establish that customs clearance has been granted.

When PDF files are selected as transport-document attachments, the server attempts to extract a labeled transport document number and issue date and fills the reference fields. Review the extracted values before saving. Text-based PDFs are supported; scanned PDFs require manual entry.

When a cleared record is selected for a trip, the app finds the newest saved appointment with the same declaration/container pair and matches its driver phone to an active driver account. A unique match selects the driver automatically; the associated available truck is selected when there is exactly one. If there is no unique match or truck, the administrator can choose manually.

As soon as a text-based appointment PDF is extracted, its declaration, container, original port name, and appointment date automatically prefill the manual clearance form. The port name is taken directly from the PDF; known port cities are filled automatically, and an additional city field appears for an unrecognized port. The clearance date is prefilled from the PDF appointment date. The manual form also has a button to load data from the most recently extracted PDF in the current session, or the latest saved PDF appointment if there is no newer extraction. It preserves other entered values and attachments. After reviewing and saving the appointment and PDF, the clearance form is opened with those values. Size defaults to 40 feet; container type remains manual. Saving a cleared record still requires explicit confirmation against official clearance proof; an appointment ticket alone does not confirm that clearance has been granted.

Administrators can download Excel templates and import up to 500 driver or truck records per `.xlsx` file (maximum 3 MB). Driver mobile numbers are normalized and stored in Saudi international format (`9665xxxxxxxx`) for manual entry and imports. Imports are validated as a whole; duplicate or invalid rows prevent the batch from being saved. A row matching a soft-deleted driver restores that record. Truck templates can optionally associate a truck with an active driver using the driver's national/residency ID.

Deleting a truck permanently removes its fleet record and releases its fleet number, plate, and serial number for reuse. Active trips still prevent deletion. Completed trips and their reports remain available using the truck details saved on each trip. The migration also purges legacy soft-deleted truck rows after saving their trip snapshots.

Drivers can record fuel or maintenance expenses against accepted trips and attach up to four PDF, JPG, or PNG receipts (8 MB total). Administrators can review the consolidated expense list, including the truck, driver, residency number, amount, type, notes, and downloadable attachments. Drivers can access attachments for their own expenses only.

The administrator's trip-tracking screen shows accepted trips, driver-reported milestones, and their timestamps. It refreshes every 30 seconds while open; it does not provide live GPS tracking.

Administrators can use the separate PDF tools screen to merge local PDF files, split a PDF into selected page ranges, extract text from text-based PDFs into editable Word documents, or add a visible text overlay to a selected PDF page. PDF.js and `pdf-lib` browser assets are served by the application, and document contents are processed locally. Word conversion does not OCR scanned documents or preserve complex layouts, images, or tables. Text added to a PDF is embedded as a visible image overlay.

The app is not yet deployed or connected to government APIs. The database starts empty; enter the company's real truck, driver, port, and account records before operations.

## VPS templates

`deploy/north-world-transport.service` and `deploy/north-world-transport.nginx.conf` are starting templates for a Linux VPS. Replace the sample domain and certificate paths, configure PostgreSQL and HTTPS, and apply migrations before enabling the service.
