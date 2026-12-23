import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client() {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['auth.connectCustomer', [data], 'POST', '/auth/register-customer/connect', data],
    ['auth.connectCustomerStatus', [7], 'GET', '/auth/register-customer/connect/7'],
    ['customerAuth.undoConnect', [data], 'POST', '/customer-auth/connect/undo', data],
    ['contacts.undoConnect', [1, 2], 'POST', '/organizations/1/customers/2/connect/undo'],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});
