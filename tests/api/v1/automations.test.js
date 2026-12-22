import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['automations.test', [1, 2, data], 'POST', '/organizations/1/automations/2/test', data],
    ['automations.runs', [1, 2], 'GET', '/organizations/1/automations/2/runs'],
    ['optOuts.list', [1], 'GET', '/organizations/1/optouts'],
    ['optOuts.list', [1, { customer_id: 3, per_page: 10 }], 'GET', '/organizations/1/optouts?customer_id=3&per_page=10'],
    ['optOuts.create', [1, data], 'PUT', '/organizations/1/optouts', data],
    ['optOuts.delete', [1, 2], 'DELETE', '/organizations/1/optouts/2'],
    ['optOuts.tagged', [1, { page: 2 }], 'GET', '/organizations/1/optouts/tagged?page=2'],
    ['optOuts.convertTagged', [1, data], 'POST', '/organizations/1/optouts/tagged', data],
    ['messagingSettings.get', [1], 'GET', '/organizations/1/messaging-settings'],
    ['messagingSettings.save', [1, data], 'PUT', '/organizations/1/messaging-settings', data],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test.each([403, 422, 503])('a %s carries the reason the API gave', async (status) => {
    const { api } = client(() => new Response(
        JSON.stringify({ success: false, errors: { error: 'validations.automation.unavailable' } }),
        { status },
    ));

    await expect(api.messagingSettings.save(1, {})).rejects.toMatchObject({
        status, serverMessage: 'validations.automation.unavailable',
    });
});
