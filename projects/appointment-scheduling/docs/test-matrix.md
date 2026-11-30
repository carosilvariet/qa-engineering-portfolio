# Appointment QA test matrix

| Scenario | Expected result | Validation layers | Portfolio coverage |
| --- | --- | --- | --- |
| Read a profile with and without a session | Anonymous request is rejected and the authenticated patient profile is returned. | API | Playwright |
| Book an available slot | Booking returns a confirmation and the UI displays the chosen provider and time. | UI, API | Playwright |
| Change a completed appointment | The update is rejected and the appointment is unchanged on reread. | API | Playwright · QA-01 |
| Move an active appointment to a past date | The original schedule is preserved. | UI, API | Documented · QA-02 |
| View the next appointment | The dashboard selects an eligible future visit. | UI | Documented · QA-03 |
| Review the list after a reschedule | The new slot appears immediately. | UI, API | Documented · QA-04 |
| Save a profile with notes blank or populated | Blank notes are accepted and populated notes stay separate from the name. | UI | Documented · QA-05, QA-06 |
| Review a provider’s profile | The name and image refer to the same provider. | UI | Documented · QA-07 |
| Verify cancellation after a fresh read | Detail, list, and stored record agree on the cancelled state. | API, database | Documented · QA-08 |
| Check future bookings with inactive providers | The query flags actionable bookings assigned to inactive providers. | Database | Synthetic SQLite fixture |
| Check exact-slot collisions | The query flags provider and time groups with multiple actionable appointments. | Database | Synthetic SQLite fixture |

The documentation rows describe scenario design and the original assessment. Playwright and SQL rows identify the checks that can be run from this repository.
