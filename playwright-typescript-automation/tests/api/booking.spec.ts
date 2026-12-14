import { test, expect } from '@playwright/test';
import { BookingClient, newBooking } from '../../utils/BookingClient';

test.describe('Booking API', () => {
  let api: BookingClient;
  let token: string;

  test.beforeEach(async ({ request }) => {
    api = new BookingClient(request);
    token = (await (await api.getToken()).json()).token;
  });

  test('create a booking and read it back @smoke', async () => {
    const booking = newBooking();
    const created = await api.create(booking);
    expect(created.ok()).toBeTruthy();
    const { bookingid } = await created.json();

    const fetched = await api.get(bookingid);
    expect(fetched.ok()).toBeTruthy();
    expect(await fetched.json()).toMatchObject(booking);
  });

  test('authorised user can update a booking', async () => {
    const { bookingid } = await (await api.create(newBooking())).json();
    const updated = newBooking({ firstname: 'Updated', totalprice: 300 });

    const res = await api.update(bookingid, updated, token);
    expect(res.ok()).toBeTruthy();
    expect(await res.json()).toMatchObject(updated);
  });

  test('authorised user can delete a booking', async () => {
    const { bookingid } = await (await api.create(newBooking())).json();
    const res = await api.remove(bookingid, token);
    // restful-booker returns 201 for a successful delete
    expect(res.status()).toBe(201);
    expect((await api.get(bookingid)).status()).toBe(404);
  });

  test('unknown booking id returns 404', async () => {
    expect((await api.get(999999999)).status()).toBe(404);
  });
});
