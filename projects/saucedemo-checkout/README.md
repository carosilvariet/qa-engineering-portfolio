# SauceDemo checkout release assessment

**Carolina Silva Riet · QA Engineering Portfolio**

I evaluated whether a shopper can complete checkout with the selected item and a consistent total, and whether the flow stops clearly when required information is missing. The exercise uses the [public Sauce Labs demo](https://www.saucedemo.com/) with fictional checkout details.

## Risk and coverage

| Priority | Risk | Evidence and coverage |
| --- | --- | --- |
| P0 | A shopper cannot confirm a valid demo order | Browser regression checks confirmation and an empty cart after finishing. |
| P0 | The order summary displays the wrong item or amount | Browser regression checks the selected product, line price, subtotal, tax, and total. The fixed values represent one baseline for this demo catalog. |
| P1 | Checkout proceeds with incomplete required information | Browser regression leaves First Name empty and checks that checkout stays on the form and retains the cart. |
| Exploratory | An error condition leaves the shopper at the review step without clear feedback | Manually compared the standard and intentionally error-seeded demo accounts. |

## Observations

Browser exploration on November 30, 2026 confirmed that the standard account showed a first-name error on incomplete submission. With valid sample input, the backpack appeared at $29.99, tax was $2.40, and the total was $32.39. Finishing displayed an order confirmation and cleared the cart.

With the demo's `error_user`, I added the same product, completed the checkout form, and reached the review screen. Selecting **Finish** left the review screen open with the item still in the cart. I recorded this as an observation of an intentionally fault-seeded persona. For a production shopper, the same outcome would block release if reproducible. I would also ask engineering to confirm order state before advising a retry, since a stalled UI alone cannot establish whether an order was created.

## Release decision

The observed standard checkout met the baseline for this single-item scenario. For a production release, I would require consistent amounts and a clear terminal outcome for checkout, plus evidence that retries cannot duplicate an order. Multi-item pricing, removing an item before checkout, all required-field cases, interruption recovery, payment, and persisted order state remain outside the verified scope of this study.

## Run locally

Requires Node.js 20 or later and access to SauceDemo. Playwright starts each test in a fresh browser context and retains a trace and screenshot on failure. A demo outage or catalog change should be distinguished from a checkout regression in triage.

```sh
npm ci
npx playwright install chromium
npm test
npm run report
```
