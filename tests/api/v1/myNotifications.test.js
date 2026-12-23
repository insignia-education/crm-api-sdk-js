import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['subscriptions', [], 'GET', '/me/push-subscriptions'],
    ['subscribe', [data], 'PUT', '/me/push-subscriptions', data],
    ['unsubscribe', ['https://push.example.com/a'], 'DELETE', '/me/push-subscriptions', { endpoint: 'https://push.example.com/a' }],
    ['settings', [], 'GET', '/me/notification-settings'],
    ['saveSettings', [data], 'PATCH', '/me/notification-settings', data],
])('myNotifications.%s calls its route', async (call, args, method, path, body = null) => {
    const { api, fetch } = client();

    await expect(api.myNotifications[call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test('a refusal carries the reason the API gave', async () => {
    const { api } = client(() => new Response(
        JSON.stringify({ success: false, errors: { error: 'validations.push.unavailable' } }),
        { status: 503 },
    ));

    await expect(api.myNotifications.subscribe({})).rejects.toMatchObject({ status: 503, serverMessage: 'validations.push.unavailable' });
});
