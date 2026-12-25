import { test, expect } from '@playwright/test';

/**
 * Restful Booker API tests with Playwright's built-in request fixture.
 * The tests run in order: later tests use the token and booking id from earlier ones.
 */
test.describe.configure({ mode: 'serial' });

const booking = {
  firstname: 'Aleksandar',
  lastname: 'Tester',
  totalprice: 250,
  depositpaid: true,
  bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
  additionalneeds: 'Breakfast',
};

let token: string;
let bookingId: number;

test.describe('Restful Booker API', () => {
  test('API-02: create auth token', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeTruthy();
    token = body.token;
  });

  test('API-03: create booking', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.post('/booking', {
      data: booking,
      headers: { Accept: 'application/json' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.bookingid).toEqual(expect.any(Number));
    expect(body.booking).toMatchObject(booking);
    bookingId = body.bookingid;
  });

  test('API-04: get booking by id', { tag: '@regression' }, async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`, {
      headers: { Accept: 'application/json' },
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(booking);
  });

  test('API-05: update booking with token', { tag: '@regression' }, async ({ request }) => {
    const updated = { ...booking, totalprice: 300, depositpaid: false };

    const response = await request.put(`/booking/${bookingId}`, {
      data: updated,
      headers: { Accept: 'application/json', Cookie: `token=${token}` },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.totalprice).toBe(300);
    expect(body.depositpaid).toBe(false);
  });

  test('API-06: update booking without token is rejected', { tag: '@regression' }, async ({ request }) => {
    const response = await request.put(`/booking/${bookingId}`, {
      data: { ...booking, firstname: 'Unauthorized' },
      headers: { Accept: 'application/json' },
    });

    expect(response.status()).toBe(403);
  });

  test('API-07: delete booking', { tag: '@regression' }, async ({ request }) => {
    const response = await request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });

    expect(response.status()).toBe(201);
  });

  test('API-08: deleted booking is not found', { tag: '@regression' }, async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(404);
  });
});
