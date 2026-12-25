# Admin User Guide — Dr. Sonagra Medical & Surgical Center

## 1. Signing In
1. Navigate to `/admin/login`.
2. Enter your staff email and password (seeded via `npm run db:seed`).
3. Sessions expire automatically after 8 hours; always click **Sign Out** on shared reception workstations.

## 2. Managing Appointment Requests
- Open the **Appointment Requests** tab in `/admin`.
- New patient submissions arrive as `PENDING` with a unique `DSN-APT-...` reference code.
- Contact the patient via phone to confirm availability, then update the status dropdown to `CONFIRMED`, `RESCHEDULED`, or `CANCELLED`.

## 3. Managing Enquiries
- Open the **Enquiries** tab to review messages submitted from `/contact`.
- Update statuses from `NEW` → `IN_PROGRESS` → `RESOLVED` → `CLOSED`.

## 4. Publishing Doctors, Departments & Facilities
- Only add profiles and services that have written approval from hospital leadership.
- Use the **Doctors**, **Departments**, and **Facilities** forms in `/admin` to create records and toggle **Publish immediately** once verified.

## 5. Hospital Settings
- Update the hospital's public address, phone number (`022 4974 6070`), tagline, and emergency notice from the **Settings** tab in `/admin`.
