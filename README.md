# QA Engineering Portfolio

**Carolina Silva Riet**

I use risk-based testing to make release decisions and investigate failures across the UI, API, and data layers.

## Appointment scheduling

A patient portal case study covering appointment lifecycle rules, data consistency, and targeted regression testing. The highest-impact finding was a cancellation that returned success while subsequent API reads and the stored record still showed the appointment as active.

- [Case study and release assessment](projects/appointment-scheduling/docs/case-study.md)
- [Test coverage and traceability](projects/appointment-scheduling/docs/test-matrix.md)
- [Run the Playwright and SQL examples](projects/appointment-scheduling/README.md)

The runnable demo uses synthetic data. The case study summarizes generalized historical observations.
