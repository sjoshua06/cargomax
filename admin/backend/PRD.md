# CargoMax — Backend Product Requirements Document (PRD)

**Version:** 1.0  
**Status:** Draft for technical review  
**Product:** CargoMax Export Shipment Management and Tracking System

---

## 1. Project Overview

### 1.1 Purpose

CargoMax requires a backend system that allows export employees to upload shipment information through Excel files, manage shipment and container records, and provide customers with a public shipment-tracking facility.

The system will use Supabase for authentication and PostgreSQL database management, with a separate backend API responsible for Excel processing, business logic, data validation, and secure access.

### 1.2 Main Objectives

1. Allow authorized employees to upload Excel shipment data.
2. Process only the sheets selected by the employee.
3. Insert new shipment records and update existing records without deleting unrelated records.
4. Support searching by HBL number or container number.
5. Provide customers with the latest approved shipment status.
6. Protect employee and customer information.
7. Maintain upload logs and row-level error information.

### 1.3 Project Scope

**Included in Phase 1:**
- Admin login.
- Export employee login.
- Export shipment management.
- Mumbai, Chennai, and Tuticorin locations.
- FCL and LCL Excel processing.
- Shipment and container database management.
- Public shipment tracking.
- Upload history and error reporting.

**Deferred:**
- Import employee functionality.
- Import shipment management.
- Shipping Bill Number management.
- Full shipment milestone history.
- Advanced analytics and reporting.

---

## 2. User Roles and Permissions

### 2.1 Admin

The admin should be able to:
- Log in securely.
- Access the employee management system.
- Manage or deactivate employee accounts, subject to the agreed admin permissions.
- View upload activity.
- Access shipment data and upload records.

### 2.2 Export Employee

The export employee should be able to:
- Log in.
- Select a location.
- Upload Excel files.
- Select which sheets should be processed.
- View shipment records.
- Search by HBL or container number.
- Review upload results and errors.
- Log out.

All export employees can select all three locations. Access should not be restricted to a single branch.

### 2.3 Public Customer

Customers should be able to:
- Open the public tracking page.
- Enter an HBL number or container number.
- View the latest approved tracking information.

Customers must not be able to access employee dashboards, upload records, internal information, or unrelated customer data.

---

## 3. Location Management

The system must support these three operational locations:

| Location | Location code |
|---|---|
| Mumbai | MUM |
| Chennai | CHE |
| Tuticorin | TUT |

The port codes are separate from the employee's operational location.

### 3.1 Port of Loading

The following values are initially supported:

- Chennai
- Kattupalli
- Ennore
- Nhava Sheva
- Tuticorin

The `PORT OF LOADING` field must remain separate from the destination `PORT` field.

Location codes and port values must not be confused. For example, Kattupalli and Ennore can belong to the Chennai operational location while retaining their own port identities.

---

## 4. Excel Upload Requirements

### 4.1 Supported Files

- Excel workbook files.
- The filename can be anything.
- The system must identify the workbook structure from its contents, not from its filename.
- The employee must select the sheets to process.
- Only selected sheets should be imported.

The system should not assume that a file named `December.xlsx` or `Book1.xlsx` represents a particular month or shipment type.

### 4.2 FCL and LCL Sheets

- FCL sheets contain 27 approved columns.
- LCL sheets contain 25 approved columns.
- The two additional FCL fields are `3LEG CONNECTION` and `ETD 3RD HUB`.

The employee must be able to select FCL, LCL, or both, depending on which sheets are present and applicable.

### 4.3 Approved Excel Columns

The approved Excel layout contains the following fields:

| No. | Column |
|---:|---|
| 1 | JOB NO |
| 2 | HBL NUMBER |
| 3 | PORT OF LOADING |
| 4 | PORT |
| 5 | CONTAINER NO |
| 6 | FEEDER VESSEL & VOY |
| 7 | ETD MAA |
| 8 | ETA HUB |
| 9 | VOLUME |
| 10 | GROSS WEIGHT |
| 11 | PKGS |
| 12 | MOTHER VESSEL & VOY |
| 13 | ETD HUB |
| 14 | ETA DEST |
| 15 | 2LEG CONNECTION |
| 16 | ETD 2ND HUB |
| 17 | ETA FINAL DESTIANTION |
| 18 | SEAL NO |
| 19 | AGENT NAME |
| 20 | CUSTOMER NAME |
| 21 | JOB TYPE |
| 22 | MBL NUMBER |
| 23 | CARRIER / CO-LOADER NAME |
| 24 | STUFFING DATE |
| 25 | DELIVERY STATUS |
| 26 | 3LEG CONNECTION (FCL only) |
| 27 | ETD 3RD HUB (FCL only) |

The approved Excel layout and the final database output schema must be treated as separate concerns. Not every Excel field should automatically become a database column. The final field-to-table mapping must be confirmed against the approved dashboard output and actual database schema before implementation.

### 4.4 Excel Parsing Rules

1. Do not depend on the filename.
2. Read workbook sheet names and headers.
3. Allow employees to select sheets before processing.
4. Map columns using approved header names or an explicitly maintained header mapping.
5. Validate required fields.
6. Preserve the original combined ETD/ETA values.
7. Do not split `ETD MAA` into separate code and date columns.
8. Do not standardize or rewrite employee-provided hub codes.
9. Preserve valid values such as `ERA HAM:21.08.2026` as entered.
10. Do not import Shipping Bill Number.
11. Report invalid rows without silently discarding them.

### 4.5 Blank Cell Handling

If an Excel cell is blank, the backend must preserve the existing database value during an update.

Example:

| Database value | Excel value | Expected result |
|---|---|---|
| Vessel A | Vessel B | Vessel B |
| Vessel A | Blank | Vessel A |
| 25.08.2026 | Blank | 25.08.2026 |
| Existing status | New status | New status |

A blank Excel cell must not automatically overwrite a populated database value with `NULL`.

An intentional clear-value operation is not yet defined and must be designed separately if required.

### 4.6 Excel Validation

The backend should validate:
- Required HBL number.
- Container number where required by the applicable shipment type.
- Duplicate rows within the same workbook.
- Valid data types and field lengths.
- Approved sheet structure.
- Recognized headers.
- Valid location and port values.
- Invalid or conflicting records.

The exact required-field rules for FCL and LCL must be confirmed before implementation.

---

## 5. Shipment and Container Data Model

### 5.1 Database Technology

- Supabase PostgreSQL.
- Supabase Authentication.
- Prisma ORM is the proposed backend ORM.

The existing Supabase schema must be inspected before modifying it. Existing tables, constraints, triggers, indexes, and Row Level Security policies must be preserved unless a reviewed change is approved.

### 5.2 Proposed Database Tables

The planned database contains eight main tables.

#### 1. users

Purpose: Store employee profile and authorization information.

Proposed fields:
- id
- auth_user_id
- name
- email
- role
- is_active
- created_at
- updated_at

Roles initially supported:
- ADMIN
- EXPORT

#### 2. locations

Purpose: Store operational locations.

Proposed fields:
- id
- name
- code
- created_at

#### 3. ports

Purpose: Store port information and its associated operational location.

Proposed fields:
- id
- name
- code, if applicable
- location_id

#### 4. shipments

Purpose: Store one record per HBL.

Proposed fields may include:
- id
- hbl_number
- job_number
- customer_name
- job_type
- destination_port
- created_at
- updated_at

`hbl_number` must be unique.

#### 5. containers

Purpose: Store physical container records.

Proposed fields:
- id
- container_number
- created_at
- updated_at

`container_number` must be unique, subject to confirmation of the company's container-number rules.

#### 6. shipment_containers

Purpose: Connect shipments with containers and store shipment-specific tracking information.

Proposed fields may include:
- id
- shipment_id
- container_id
- location_id
- port_of_loading
- vessel and voyage information
- ETD/ETA information
- delivery status
- other approved tracking fields

The relationship must support:
- One HBL associated with multiple containers.
- A container associated with multiple HBLs where applicable, including LCL cases.

A unique constraint should prevent duplicate shipment-container relationships:

`UNIQUE (shipment_id, container_id)`

#### 7. upload_batches

Purpose: Record Excel upload activity.

Proposed fields:
- id
- uploaded_by
- location_id
- filename
- uploaded_at
- status
- total_rows
- inserted_rows
- updated_rows
- unchanged_rows
- failed_rows

#### 8. upload_errors

Purpose: Record individual row errors.

Proposed fields:
- id
- upload_batch_id
- sheet_name
- row_number
- error_message
- row_data, where appropriate
- created_at

### 5.3 Relationships

- One shipment can have multiple container relationships.
- One container can be linked to multiple shipments where applicable.
- Each shipment-container relationship belongs to a location.
- Each upload batch belongs to an employee and a location.
- Each upload error belongs to an upload batch.

The final schema must be reconciled with the existing Supabase database before any migration is executed.

---

## 6. Insert and Update Logic (UPSERT)

### 6.1 Main Requirement

The system must use insert/update logic.

It must never delete all existing shipment records for a location simply because a new Excel workbook was uploaded.

Records not present in a new workbook must remain in the database.

### 6.2 Identification Rules

The backend should identify records using:

- HBL number to identify a shipment.
- Container number to identify a physical container.
- Shipment ID and container ID to identify their relationship.

### 6.3 Processing Flow

For every valid Excel row:

1. Find the shipment using HBL number.
2. If the shipment does not exist, insert it.
3. Find the container using container number.
4. If the container does not exist, insert it.
5. Find the shipment-container relationship.
6. If the relationship exists, update its applicable fields.
7. If the relationship does not exist, insert it.
8. Preserve existing values when incoming Excel cells are blank.
9. Record processing results.

### 6.4 Update Rules

| Situation | Action |
|---|---|
| HBL does not exist | Insert shipment |
| Container does not exist | Insert container |
| HBL and container relationship does not exist | Insert relationship |
| Relationship already exists | Update relationship |
| Excel cell is blank | Preserve existing value |
| Record is absent from uploaded workbook | Keep existing database record |

### 6.5 Upload Results

After processing, return:
- Total rows.
- Inserted rows.
- Updated rows.
- Unchanged rows.
- Failed rows.

The employee should be able to view row numbers and error descriptions for failed rows.

### 6.6 Data Integrity

The implementation must consider:
- Database transactions.
- Duplicate rows in one workbook.
- Concurrent uploads.
- Partial failures.
- Unique constraint violations.
- Repeated uploads of the same workbook.
- Older workbooks overwriting newer information.

The company must decide how to identify and handle stale workbooks. Upload time alone does not prove that the source data is newer.

---

## 7. Employee Dashboard Requirements

### 7.1 Login

Employees must log in using their authorized credentials.

After successful authentication, the system should load the employee dashboard.

### 7.2 Dashboard Workflow

1. Employee logs in.
2. Employee selects a location.
3. Employee uploads an Excel workbook.
4. Backend identifies available sheets.
5. Employee selects applicable sheets.
6. Backend validates and processes selected sheets.
7. Dashboard displays upload results.
8. Employee can search shipment records.
9. Employee can log out.

### 7.3 Dashboard Features

- Location selection.
- Excel upload.
- Sheet selection.
- Upload progress.
- Upload success/failure summary.
- Row-level error report.
- Shipment data table.
- HBL search.
- Container-number search.
- Logout.

### 7.4 Search

The employee dashboard must support searching by:
- HBL number.
- Container number.

The search should return matching shipment records and associated container information.

---

## 8. Public Shipment Tracking

### 8.1 Customer Tracking Page

Customers should be able to search using either:
- HBL number.
- Container number.

The search must use OR logic:

`HBL number matches OR container number matches`

Customers do not need to enter a Shipping Bill Number.

### 8.2 Tracking Response

The API should return only the approved public tracking fields, such as:
- HBL number.
- Container number.
- Port of loading.
- Destination port.
- Vessel and voyage information.
- ETD/ETA information.
- Latest delivery status.

The final public response field list must be approved before production.

### 8.3 Latest Status Only

The system needs to show the latest status.

Full shipment milestone history is not required in Phase 1.

### 8.4 LCL Privacy

A physical container may be associated with multiple HBLs.

A customer searching by container number must not automatically receive unrelated customers' private shipment information.

The business must approve the exact public response behavior for shared LCL containers. The API should return only information approved for public display and must avoid exposing other customers' details.

### 8.5 No Matching Record

If no shipment is found, the tracking page should display a clear message that no matching shipment was found.

The response must not reveal whether unrelated customer records exist.

---

## 9. Authentication and Authorization

### 9.1 Authentication Provider

Supabase Authentication will be used for employee login.

### 9.2 Backend Authentication

The React frontend should send the Supabase access token to the backend.

The Express backend must:
1. Verify the token signature.
2. Verify expiration.
3. Identify the authenticated user.
4. Load the user's database profile.
5. Verify the user's active status.
6. Verify the user's role.
7. Authorize the requested operation.

The backend must not trust a role value supplied by the frontend.

### 9.3 Permissions

| Feature | Admin | Export |
|---|---:|---:|
| Login | Yes | Yes |
| Employee dashboard | As authorized | Yes |
| Upload export Excel | As authorized | Yes |
| View upload results | Yes | Yes |
| Manage employee accounts | As authorized | No |
| Public tracking | Not required | Not required |

The exact Admin permissions should be confirmed against the existing Supabase setup.

### 9.4 Security Requirements

- Never expose the Supabase service-role key in React.
- Store secrets in backend environment variables.
- Disable public employee registration.
- Validate all API inputs.
- Enforce authorization on the backend.
- Apply rate limiting to public tracking.
- Use HTTPS in production.
- Protect upload endpoints.
- Restrict public tracking response fields.
- Review Supabase RLS policies and database grants.

Enabling RLS alone does not guarantee that the access policies are correct.

---

## 10. Proposed Backend Technology Stack

| Component | Proposed technology |
|---|---|
| Frontend | Existing React application |
| Backend | Node.js |
| API framework | Express.js |
| Language | TypeScript |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| ORM | Prisma |
| Excel parsing | SheetJS or ExcelJS |
| API testing | Postman |
| Backend testing | Jest or Vitest |
| Deployment | To be confirmed |

The selected Excel parsing library and hosting provider must be finalized before implementation.

---

## 11. Proposed Backend Folder Structure

```text
cargomax-backend/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── db/
│   │   └── prisma.ts
│   │
│   ├── middleware/
│   │   ├── authenticate.ts
│   │   ├── authorize.ts
│   │   └── errorHandler.ts
│   │
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── location.routes.ts
│   │   ├── upload.routes.ts
│   │   ├── shipment.routes.ts
│   │   └── tracking.routes.ts
│   │
│   ├── controllers/
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── upload.service.ts
│   │   ├── shipment.service.ts
│   │   ├── tracking.service.ts
│   │   └── upsert.service.ts
│   │
│   ├── excel/
│   │   ├── workbookReader.ts
│   │   ├── headerMapper.ts
│   │   ├── rowParser.ts
│   │   └── rowValidator.ts
│   │
│   ├── validators/
│   ├── types/
│   ├── utils/
│   └── app.ts
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

---

## 12. Proposed API Requirements

These are proposed endpoints; final routes and request/response schemas will be confirmed during implementation.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/me` | Current authenticated employee |
| GET | `/api/locations` | Retrieve available locations |
| POST | `/api/uploads/preview` | Read workbook and list sheets |
| POST | `/api/uploads` | Process selected sheets |
| GET | `/api/uploads/:id` | Retrieve upload summary |
| GET | `/api/uploads/:id/errors` | Retrieve row errors |
| GET | `/api/shipments` | Retrieve employee shipment records |
| GET | `/api/tracking?q=...` | Public HBL/container tracking |

### 12.1 Upload Preview

The preview API should:
- Accept an Excel file.
- Read its workbook structure.
- Return available sheet names.
- Identify recognizable headers.
- Allow the employee to select sheets for processing.

### 12.2 Upload Processing

The upload API should:
- Require employee authentication.
- Validate employee permissions.
- Accept selected sheet names.
- Process only those sheets.
- Apply the UPSERT rules.
- Record batch information.
- Record row-level errors.
- Return processing counts.

### 12.3 Public Tracking

The tracking API should:
- Accept an HBL or container search query.
- Search using OR logic.
- Return approved public fields only.
- Handle shared LCL container relationships safely.
- Return a generic no-result response.

---

## 13. Upload Storage and Retention

Permanent Excel-file storage is not yet a confirmed requirement.

The initial implementation may process files temporarily and store:
- Upload metadata.
- Processing counts.
- Error details.

Before production, CargoMax must decide:
- Whether original Excel files should be retained.
- How long files and error data should be retained.
- Who can access retained workbooks.
- Whether sensitive row data may be included in error logs.

---

## 14. Error Handling

The backend must handle:
- Unsupported file formats.
- Corrupt workbooks.
- Missing sheets.
- Missing or unrecognized headers.
- Invalid HBL values.
- Invalid container values.
- Duplicate rows.
- Database constraint errors.
- Authentication failures.
- Unauthorized operations.
- Database connection failures.
- Unexpected server errors.

Errors should be understandable to employees without exposing internal stack traces, database credentials, or sensitive customer information.

---

## 15. Non-Functional Requirements

### 15.1 Performance
- Workbook processing should be suitable for the company's expected Excel sizes.
- Database queries should use appropriate indexes.
- Large uploads should not unnecessarily block unrelated API requests.
- Upload limits must be configured before production.

### 15.2 Reliability
- Database changes should use appropriate transactions.
- Failed rows should be identifiable.
- Unrelated existing records must not be deleted by uploads.
- Repeated uploads should not create duplicate shipment-container relationships.

### 15.3 Security
- Authentication and authorization must be enforced server-side.
- Public tracking must expose only approved information.
- Secrets must remain on the server.
- Uploads must be validated and protected.

### 15.4 Maintainability
- Separate routes, controllers, services, validation, and Excel parsing.
- Use TypeScript types.
- Keep business logic out of route handlers.
- Write automated tests for critical workflows.

---

## 16. Testing and Acceptance Criteria

### 16.1 Authentication Tests

- Admin can log in.
- Export employee can log in.
- Invalid credentials are rejected.
- Expired tokens are rejected.
- Inactive users cannot access protected endpoints.
- Export users cannot perform admin-only actions.

### 16.2 Excel Tests

- A workbook with an arbitrary filename can be processed.
- FCL sheet can be selected and processed.
- LCL sheet can be selected and processed.
- Both sheets can be selected.
- Unselected sheets are not processed.
- Combined ETD/ETA fields remain unchanged.
- Hub codes are preserved as entered.
- Invalid rows are reported.

### 16.3 UPSERT Tests

- New HBL creates a shipment.
- Existing HBL is reused.
- New container creates a container record.
- Existing container is reused.
- Existing shipment-container relationship is updated.
- New relationship is inserted.
- Blank Excel cells preserve existing values.
- Records absent from a workbook remain in the database.
- Repeated upload does not create duplicate relationships.

### 16.4 Tracking Tests

- HBL search works.
- Container search works.
- Search supports either identifier.
- Multiple HBLs linked to an LCL container are handled safely.
- Unrelated customer information is not exposed.
- Unknown tracking queries return a safe no-result response.

### 16.5 Production Acceptance

The system can be accepted for production when:
- Employee authentication works.
- Excel upload and sheet selection work.
- Approved fields are correctly imported.
- UPSERT behavior is verified.
- Upload errors are visible.
- Employee search works.
- Public tracking works.
- LCL privacy rules are verified.
- RLS and backend authorization are reviewed.
- Backup and deployment procedures are established.

---

## 17. Development Roadmap

### Phase 1 — Existing Database Audit
- Inspect Supabase tables.
- Inspect relationships and constraints.
- Inspect triggers and indexes.
- Inspect RLS policies and grants.
- Compare actual schema with this PRD.
- Use Prisma introspection before making schema changes.

### Phase 2 — Backend Setup
- Initialize Node.js and Express.
- Configure TypeScript.
- Configure environment variables.
- Connect Prisma to Supabase.
- Add health-check endpoint.

### Phase 3 — Authentication
- Verify Supabase JWT.
- Implement authentication middleware.
- Implement role authorization.
- Test Admin and Export accounts.

### Phase 4 — Excel Processing
- Implement workbook reader.
- Implement sheet selection.
- Implement header mapping.
- Implement row parsing.
- Implement validation.
- Add upload preview.

### Phase 5 — Database UPSERT
- Implement shipment lookup.
- Implement container lookup.
- Implement relationship lookup.
- Implement insert/update behavior.
- Preserve blank-cell values.
- Add transactions and upload logs.
- Add row-level error reporting.

### Phase 6 — Employee Dashboard APIs
- Location API.
- Upload API.
- Upload status API.
- Error report API.
- Shipment search API.

### Phase 7 — Public Tracking
- HBL search.
- Container search.
- Public response filtering.
- LCL privacy handling.
- Rate limiting.

### Phase 8 — Testing and Deployment
- Unit tests.
- Integration tests.
- Security tests.
- Upload performance tests.
- Staging deployment.
- Production deployment.
- Monitoring and backup setup.

---

## 18. Open Decisions Before Production

The following decisions must be confirmed rather than assumed:

1. **Database mapping:** Which of the 27 Excel fields must be stored, and which should only appear in the employee dashboard?
2. **FCL/LCL validation:** Which fields are mandatory for each shipment type?
3. **Stale workbooks:** How should the system prevent older Excel data from overwriting newer information?
4. **Duplicate rows:** Should duplicate HBL/container rows be rejected or resolved using a defined rule?
5. **LCL tracking:** What exact information may a customer see when searching for a shared container?
6. **Blank cells:** Is there a separate way for employees to intentionally clear a database value?
7. **Upload retention:** Should original Excel workbooks be stored, and for how long?
8. **Upload limits:** What is the maximum workbook size and expected row count?
9. **Date handling:** Which date formats are accepted, and should dates be stored as dates or preserved as text?
10. **Container reuse:** Can a physical container be linked to different shipments over time, and how should that be represented?
11. **Admin permissions:** What exact employee-management and data-management operations can Admin perform?
12. **Deployment:** Which server or hosting environment will run the Express backend?

---

## 19. Final Product Definition

The CargoMax backend will provide a secure export shipment management system in which authorized employees upload selected Excel sheets, the backend validates and processes shipment data using insert/update logic, and customers can retrieve the latest approved tracking information using either an HBL number or container number.

The system must preserve existing records that are not included in a new upload, maintain the relationship between HBLs and containers, support FCL and LCL shipments, and prevent unauthorized access to internal or unrelated customer information.

**Implementation principle:** The existing Supabase database is the starting point. Audit it before changing it. The PRD describes the intended product behavior; it does not authorize destructive database migrations or assume that every proposed table and field already exists.