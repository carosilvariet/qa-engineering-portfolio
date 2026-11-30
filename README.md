# QA Engineering Portfolio

**Carolina Silva Riet**

I use risk-based testing to make release decisions and investigate failures across the UI, API, and data layers.

## Appointment scheduling

A patient portal case study covering appointment lifecycle rules, data consistency, and targeted regression testing. The highest-impact finding was a cancellation that returned success while subsequent API reads and the stored record still showed the appointment as active.

- [Case study and release assessment](projects/appointment-scheduling/docs/case-study.md)
- [Test coverage and traceability](projects/appointment-scheduling/docs/test-matrix.md)
- [Run the Playwright and SQL examples](projects/appointment-scheduling/README.md)

The runnable demo uses synthetic data. The case study summarizes generalized historical observations.

## SauceDemo checkout

A release assessment for a demo storefront. It covers required-field validation, item and amount consistency, order confirmation, and how to interpret behavior from an intentionally fault-seeded account.

- [Checkout assessment and coverage](projects/saucedemo-checkout/README.md)
- [Playwright checkout regression](projects/saucedemo-checkout/tests/checkout.spec.cjs)
