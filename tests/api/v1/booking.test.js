import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['bookings.members', [1], 'GET', '/organizations/1/booking/members'],
    ['bookings.member', [1, 2], 'GET', '/organizations/1/booking/members/2'],
    ['bookings.editMember', [1, 2, data], 'PATCH', '/organizations/1/booking/members/2', data],
    ['bookings.addTimeOff', [1, 2, data], 'PUT', '/organizations/1/booking/members/2/time-off', data],
    ['bookings.deleteTimeOff', [1, 2, 3], 'DELETE', '/organizations/1/booking/members/2/time-off/3'],
    ['bookings.types', [1], 'GET', '/organizations/1/booking/types'],
    ['bookings.type', [1, 2], 'GET', '/organizations/1/booking/types/2'],
    ['bookings.createType', [1, data], 'PUT', '/organizations/1/booking/types', data],
    ['bookings.editType', [1, 2, data], 'PATCH', '/organizations/1/booking/types/2', data],
    ['bookings.deleteType', [1, 2], 'DELETE', '/organizations/1/booking/types/2'],
    ['bookings.list', [1, { status: 'no_show' }], 'GET', '/organizations/1/booking/bookings?status=no_show'],
    ['bookings.slots', [1, 2, { from: 'a' }], 'GET', '/organizations/1/booking/types/2/slots?from=a'],
    ['bookings.book', [1, data], 'PUT', '/organizations/1/booking/bookings', data],
    ['contacts.create', [1, data], 'PUT', '/organizations/1/customers', data],
    ['bookings.get', [1, 2], 'GET', '/organizations/1/booking/bookings/2'],
    ['bookings.edit', [1, 2, data], 'PATCH', '/organizations/1/booking/bookings/2', data],
    ['bookings.cancel', [1, 2, data], 'POST', '/organizations/1/booking/bookings/2/cancel', data],
    ['myBookings.list', [{ page: 2 }], 'GET', '/me/bookings?page=2'],
    ['myBookings.get', [3], 'GET', '/me/bookings/3'],
    ['myBookings.options', [{ organization: 'acme', type: 'call' }], 'GET', '/me/bookings/options?organization=acme&type=call'],
    ['myBookings.create', [data], 'POST', '/me/bookings', data],
    ['myBookings.slots', [3, { from: 'a' }], 'GET', '/me/bookings/3/slots?from=a'],
    ['myBookings.move', [3, data], 'POST', '/me/bookings/3/move', data],
    ['myBookings.cancel', [3, data], 'POST', '/me/bookings/3/cancel', data],
    ['publicBooking.types', ['ac me'], 'GET', '/public/ac%20me/booking-types'],
    ['publicBooking.type', ['acme', 'a/b'], 'GET', '/public/acme/booking-types/a%2Fb'],
    ['publicBooking.member', ['acme', 'ana'], 'GET', '/public/acme/booking-members/ana'],
    ['publicBooking.slots', ['acme', 'a/b', { from: 'a' }], 'GET', '/public/acme/booking-types/a%2Fb/slots?from=a'],
    ['publicBooking.options', ['acme', 'call', data], 'POST', '/public/acme/booking-types/call/options', data],
    ['publicBooking.book', ['acme', 'call', data], 'POST', '/public/acme/booking-types/call/bookings', data],
    ['publicBooking.get', ['tok'], 'GET', '/public/bookings/tok'],
    ['publicBooking.linkSlots', ['tok', { from: 'a' }], 'GET', '/public/bookings/tok/slots?from=a'],
    ['publicBooking.move', ['tok', data], 'POST', '/public/bookings/tok/move', data],
    ['publicBooking.cancel', ['tok', data], 'POST', '/public/bookings/tok/cancel', data],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test('a taken time fails with the free ones', async () => {
    const slots = [{ starts_at: 'x', ends_at: 'y' }];
    const { api } = client(() => new Response(
        JSON.stringify({ success: false, errors: { error: 'validations.booking.slot_taken', slots } }),
        { status: 409 },
    ));

    await expect(api.publicBooking.book('acme', 'call', data)).rejects.toMatchObject({
        status: 409, serverMessage: 'validations.booking.slot_taken', data: { errors: { slots } },
    });
});
