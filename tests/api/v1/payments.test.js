import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';

function client() {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"data":[],"total":0}}'));
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['conversations.reopen', [1, 2], 'POST', '/organizations/1/conversations/2/duplicate'],
    ['billing.historicPayments', [1, { page: 2, per_page: 10 }], 'GET', '/organizations/1/payments/historic?page=2&per_page=10'],
    ['billing.pendingPayments', [1], 'GET', '/organizations/1/payments/pending'],
])('%s calls its route', async (name, args, method, path) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ data: [], total: 0 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBeUndefined();
});
