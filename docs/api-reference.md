# API Reference — Dr. Sonagra Medical & Surgical Center

## Public Endpoints
| Method | Path | Purpose | Security |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/appointments` | Submit an appointment request (`PENDING` status) | Zod validation, IP rate limit (8/min), idempotency key duplicate guard |
| `POST` | `/api/enquiries` | Submit a contact enquiry (`NEW` status) | Zod validation, IP rate limit (10/min) |

## Admin Endpoints (Authenticated HTTP-Only Session Required)
| Method | Path | Required Permission | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/admin/auth/login` | Public (rate-limited) | Verify credentials and set HTTP-only session cookie |
| `POST` | `/api/admin/auth/logout` | Authenticated | Clear session cookie and log logout event |
| `PATCH` | `/api/admin/appointments/[id]` | `appointments:write` | Update appointment status (`CONFIRMED`, `CANCELLED`, etc.) |
| `PATCH` | `/api/admin/enquiries/[id]` | `enquiries:write` | Update enquiry status and assignment |
| `POST` | `/api/admin/doctors` | `content:write` (+ `content:publish`) | Create and optionally publish verified doctor profile |
| `POST` | `/api/admin/departments` | `content:write` (+ `content:publish`) | Create and optionally publish verified department |
| `POST` | `/api/admin/facilities` | `content:write` (+ `content:publish`) | Create and optionally publish verified facility |
| `PATCH` | `/api/admin/settings` | `settings:manage` | Update hospital name, address, phone, tagline, and notice |
