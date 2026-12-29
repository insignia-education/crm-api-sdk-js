import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['organizationMarketplace.listings', [1, { page: 2 }], 'GET', '/organizations/1/marketplace/listings?page=2'],
    ['restaurant.get', [1], 'GET', '/organizations/1/restaurant'],
    ['restaurant.editSettings', [1, data], 'PATCH', '/organizations/1/restaurant/settings', data],
    ['restaurant.createArea', [1, data], 'PUT', '/organizations/1/restaurant/areas', data],
    ['restaurant.editArea', [1, 2, data], 'PATCH', '/organizations/1/restaurant/areas/2', data],
    ['restaurant.deleteArea', [1, 2], 'DELETE', '/organizations/1/restaurant/areas/2'],
    ['restaurant.createTable', [1, data], 'PUT', '/organizations/1/restaurant/tables', data],
    ['restaurant.editTable', [1, 2, data], 'PATCH', '/organizations/1/restaurant/tables/2', data],
    ['restaurant.deleteTable', [1, 2], 'DELETE', '/organizations/1/restaurant/tables/2'],
    ['restaurant.menus', [1], 'GET', '/organizations/1/restaurant/menus'],
    ['restaurant.createMenu', [1, data], 'PUT', '/organizations/1/restaurant/menus', data],
    ['restaurant.editMenu', [1, 2, data], 'PATCH', '/organizations/1/restaurant/menus/2', data],
    ['restaurant.deleteMenu', [1, 2], 'DELETE', '/organizations/1/restaurant/menus/2'],
    ['restaurant.times', [1, { date: 'a', party_size: 2 }], 'GET', '/organizations/1/restaurant/times?date=a&party_size=2'],
    ['restaurant.reservations', [1, { date: 'a' }], 'GET', '/organizations/1/restaurant/reservations?date=a'],
    ['restaurant.reservation', [1, 2], 'GET', '/organizations/1/restaurant/reservations/2'],
    ['restaurant.reserve', [1, data], 'PUT', '/organizations/1/restaurant/reservations', data],
    ['restaurant.setStatus', [1, 2, 'seated'], 'POST', '/organizations/1/restaurant/reservations/2/status', { status: 'seated' }],
    ['restaurant.addItems', [1, 2, [data]], 'POST', '/organizations/1/restaurant/reservations/2/items', { items: [data] }],
    ['restaurant.removeItem', [1, 2, 3], 'DELETE', '/organizations/1/restaurant/reservations/2/items/3'],
    ['restaurant.pay', [1, 2, 3, data], 'POST', '/organizations/1/restaurant/reservations/2/orders/3/pay', data],
    ['publicRestaurant.menus', ['ac me'], 'GET', '/public/ac%20me/menus'],
    ['publicRestaurant.tables', ['acme'], 'GET', '/public/acme/tables'],
    ['publicRestaurant.times', ['acme', { date: 'a' }], 'GET', '/public/acme/tables/times?date=a'],
    ['publicRestaurant.reserve', ['acme', data], 'POST', '/public/acme/tables/reservations', data],
    ['publicRestaurant.get', ['tok'], 'GET', '/public/table-reservations/tok'],
    ['publicRestaurant.cancel', ['tok'], 'POST', '/public/table-reservations/tok/cancel'],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});
