const { test, expect } = require('@playwright/test');
const { patient, finishedAppointment, provider, slot } = require('../fixtures/demo.json');

async function demoHeaders(request) {
  const response = await request.post('/demo/session');
  expect(response.status()).toBe(200);
  const { session } = await response.json();
  expect(session).toBeTruthy();
  return { Authorization: `Bearer ${session}` };
}

test('the patient profile requires a session', async ({ request }) => {
  const anonymous = await request.get('/demo/profile');
  expect(anonymous.status()).toBe(401);

  const headers = await demoHeaders(request);
  const profile = await request.get('/demo/profile', { headers });
  expect(profile.status()).toBe(200);
  expect(await profile.json()).toEqual(patient);
});

test('a completed appointment cannot be rescheduled', async ({ request }) => {
  const headers = await demoHeaders(request);
  const path = `/demo/appointments/${finishedAppointment.id}`;
  const before = await request.get(path, { headers });
  expect(before.status()).toBe(200);
  expect(await before.json()).toEqual(finishedAppointment);

  const change = await request.patch(path, { headers, data: { slot } });
  expect(change.status()).toBe(409);

  const after = await request.get(path, { headers });
  expect(after.status()).toBe(200);
  expect(await after.json()).toEqual(finishedAppointment);
});

test('a patient can book a slot and see its confirmation', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Provider').selectOption(provider);
  await page.getByLabel('Time').selectOption(slot);

  const booking = page.waitForResponse(response =>
    new URL(response.url()).pathname === '/demo/appointments'
    && response.request().method() === 'POST'
  );
  await page.getByRole('button', { name: 'Book appointment' }).click();

  const response = await booking;
  expect(response.status()).toBe(201);
  expect(await response.json()).toEqual({ provider, slot, status: 'booked' });
  await expect(page.getByRole('status')).toHaveText(
    `Appointment booked with ${provider} at ${slot}.`
  );
});
