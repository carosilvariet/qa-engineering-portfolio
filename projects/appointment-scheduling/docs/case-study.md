# Assessing the appointment lifecycle

I prioritized appointment booking, rescheduling, and cancellation because a misleading confirmation or unavailable time slot can affect both patients and clinic capacity. My assessment combined exploratory UI testing, API checks, read-only SQL validation, and targeted Playwright automation.

## How I tested

1. Establish a positive booking baseline and identify the states and time boundaries relevant to rescheduling and cancellation.
2. Compare what the patient sees with what the API returns. Check the resulting record after a state change instead of relying solely on the immediate response.
3. Use SQL to inspect persisted status and identify scheduling anomalies across multiple records.
4. Document each finding with its observed behavior, expected behavior, and impact. Automate a small set of checks around the highest-value scenarios.

## Findings from the original assessment

The names and descriptions below have been generalized. Severity and priority reflect the assessment at the time.

| ID | Observed behavior | Expected behavior | Severity / priority |
| --- | --- | --- | --- |
| QA-01 | Completed and cancelled appointments could be rescheduled. | Closed appointments reject schedule changes and retain their existing state. | High / High |
| QA-02 | An active appointment could be moved to a past date. | Date validation prevents the change and preserves the original slot. | High / High |
| QA-03 | The dashboard displayed a past appointment as the next visit. | Only eligible future visits appear as upcoming. | High / High |
| QA-04 | The list showed the old appointment details immediately after a successful reschedule. | The list reflects the confirmed slot as soon as the change succeeds. | Medium / High |
| QA-05 | Saving a profile required a notes field labeled optional. | Profile changes can be saved with notes left blank. | Medium / Medium |
| QA-06 | Profile notes appeared as part of the patient’s name. | The name and notes remain separate in storage and display. | Medium / Medium |
| QA-07 | A provider’s profile image and displayed name did not match. | The profile displays the image associated with that provider. | Medium / Medium |
| QA-08 | Cancellation returned success while follow-up reads and the database still showed an active appointment. | A confirmed cancellation is reflected in subsequent reads and the stored status. | High / High |

## How I investigated cancellation

A successful response was the first signal. I checked the same appointment in the detail and list responses, then compared the stored status. Across those checks the record remained active, narrowing the issue to a state change that had failed to persist. The key regression assertion is that a confirmed cancellation remains cancelled when the record is read again through a fresh request.

The SQL work also surfaced potential slot collisions and future appointments assigned to inactive providers. I treated collisions as records to investigate against the scheduling rules. The included query detects exact matches on start time and provider, with cancelled appointments excluded from capacity. Duration-based overlaps require start and end times.

## Release assessment

The positive booking journey worked in the original review. The lifecycle and persistence findings were the highest-priority release risks because they could leave patients and staff with conflicting information about a visit. My retest would cover the corrected transition, the stored state, and a fresh view of the affected appointment. The original automation tracked one known lifecycle defect as an expected failure. The portfolio demo models the intended rule and checks both the rejection and the unchanged record.

## Proposed release gate

I would hold release while a confirmed cancellation can leave an appointment active, or while closed appointments can move to another slot. To clear the gate, I would require a targeted retest of the corrected API transition, verification of persisted state, and a fresh UI read for the affected flows. For confirmed slot collisions, I would also verify the scheduling rule with the product owner and exercise concurrent requests before marking the risk resolved.

The demo suite exercises a subset of these checks. It leaves cancellation persistence, concurrent booking, and the real database integration outside its automated coverage.
