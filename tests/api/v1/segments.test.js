import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['segments.list', [1], 'GET', '/organizations/1/segments'],
    ['segments.get', [1, 2], 'GET', '/organizations/1/segments/2'],
    ['segments.create', [1, data], 'PUT', '/organizations/1/segments', data],
    ['segments.edit', [1, 2, data], 'PATCH', '/organizations/1/segments/2', data],
    ['segments.delete', [1, 2], 'DELETE', '/organizations/1/segments/2'],
    ['segments.count', [1, data], 'POST', '/organizations/1/segments/count', data],
    ['scoreRules.list', [1], 'GET', '/organizations/1/score-rules'],
    ['scoreRules.create', [1, data], 'PUT', '/organizations/1/score-rules', data],
    ['scoreRules.edit', [1, 2, data], 'PATCH', '/organizations/1/score-rules/2', data],
    ['scoreRules.delete', [1, 2], 'DELETE', '/organizations/1/score-rules/2'],
    ['contacts.list', [1], 'GET', '/organizations/1/customers'],
    ['contacts.list', [1, { segment_id: 3, page: 2 }], 'GET', '/organizations/1/customers?segment_id=3&page=2'],
    ['contacts.list', [1, { rules: '{}' }], 'GET', '/organizations/1/customers?rules=%7B%7D'],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test('rules given as an object go as JSON', async () => {
    const { api, fetch } = client();
    const rules = { match: 'all', conditions: [{ field: 'tag', operator: 'has', value: 3 }] };

    await api.contacts.list(1, { rules });

    expect(JSON.parse(new URL(fetch.mock.calls[0][0]).searchParams.get('rules'))).toEqual(rules);
});

test('a broken segment fails with its reason', async () => {
    const { api } = client(() => new Response(
        JSON.stringify({ success: false, errors: { error: 'validations.segment.broken' } }),
        { status: 422 },
    ));

    await expect(api.segments.count(1, { segment_id: 2 })).rejects.toMatchObject({
        status: 422, serverMessage: 'validations.segment.broken',
    });
});
