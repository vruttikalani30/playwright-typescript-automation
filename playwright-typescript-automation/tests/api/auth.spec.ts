import { test, expect } from '@playwright/test';
import { BookingClient, newBooking } from '../../utils/BookingClient';

test.describe('Authentication and access control', () => {
  test('valid credentials return a token @smoke', async ({ request }) => {
    const api = new BookingClient(request);
    const res = await api.getToken();
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('bad credentials do not return a token', async ({ request }) => {
    const api = new BookingClient(request);
    const body = await (await api.getToken('admin', 'wrong')).json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('update without a token is rejected', async ({ request }) => {
    const api = new BookingClient(request);
    const { bookingid } = await (await api.create(newBooking())).json();
    const res = await api.update(bookingid, newBooking({ firstname: 'Hacker' }));
    expect(res.status()).toBe(403);
  });

  test('update with an invalid token is rejected', async ({ request }) => {
    const api = new BookingClient(request);
    const { bookingid } = await (await api.create(newBooking())).json();
    const res = await api.update(bookingid, newBooking({ firstname: 'Hacker' }), 'not-a-real-token');
    expect(res.status()).toBe(403);
  });

  test('delete without a token is rejected and the booking survives', async ({ request }) => {
    const api = new BookingClient(request);
    const { bookingid } = await (await api.create(newBooking())).json();
    expect((await api.remove(bookingid)).status()).toBe(403);
    expect((await api.get(bookingid)).ok()).toBeTruthy();
  });
});
