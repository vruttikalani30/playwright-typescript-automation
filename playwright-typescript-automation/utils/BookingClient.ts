import { APIRequestContext, APIResponse } from '@playwright/test';

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
};

export function newBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Test',
    lastname: `User${Date.now()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  async getToken(username = 'admin', password = 'password123'): Promise<APIResponse> {
    return this.request.post('/auth', { data: { username, password } });
  }

  async create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  async get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  async update(id: number, booking: Booking, token?: string): Promise<APIResponse> {
    const headers: Record<string, string> = {};
    if (token) headers['Cookie'] = `token=${token}`;
    return this.request.put(`/booking/${id}`, { data: booking, headers });
  }

  async remove(id: number, token?: string): Promise<APIResponse> {
    const headers: Record<string, string> = {};
    if (token) headers['Cookie'] = `token=${token}`;
    return this.request.delete(`/booking/${id}`, { headers });
  }
}
