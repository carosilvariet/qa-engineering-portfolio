# Appointment Scheduling QA Case Study

**Carolina Silva Riet · QA portfolio**

I used risk-based testing to assess a patient portal’s appointment lifecycle. The central question was whether the UI, API, and database agreed on an appointment’s state after a booking, reschedule, or cancellation.

The most significant finding was a cancellation that appeared successful at the API boundary while the appointment remained active on reread and in the database. By following the same record across layers, I identified a persistence problem that a status-code check alone would have missed.

## Explore the work

| Artifact | What it demonstrates |
| --- | --- |
| [Case study](docs/case-study.md) | Risk prioritization, eight generalized findings, and the cancellation investigation |
| [Test matrix](docs/test-matrix.md) | Expected behavior, validation layers, and traceability to demo checks |
| [Playwright suite](tests/appointments.spec.cjs) | API session checks, a lifecycle regression, and a browser booking flow |
| [SQL validation](sql/checks.sql) | Inactive-provider bookings, slot collisions, and appointment counts |

The case study summarizes historical observations in generalized language. The runnable examples use a newly built local demo and fictional records. Their results describe that demo only.

## Run the Playwright demo

Use Node.js 20 or later. Playwright starts the demo on port 4173 using the loopback address. The suite uses a built-in demo session and requires no account or external test environment.

```sh
npm ci
npx playwright install chromium
npm test
```

Run `npm run report` to open the HTML report. To try the booking flow manually, run `npm run demo` and open `http://127.0.0.1:4173`.

## Run the SQL examples

With the SQLite CLI installed, run from the repository root.

```sh
cat sql/seed.sql sql/checks.sql | sqlite3 -header -column :memory:
```

The fixture yields one future booking with an inactive provider (appointment 104), one exact-slot collision (provider 1 at 10:00, with two actionable bookings), and provider appointment counts of 3, 2, and 0. The SQL fixture is independent of the booking demo.
