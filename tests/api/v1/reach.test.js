import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

const org = '/organizations/1';

test.each([
    ['broadcasts.list', [1, { page: 2 }], 'GET', `${org}/broadcasts?page=2`],
    ['broadcasts.get', [1, 2], 'GET', `${org}/broadcasts/2`],
    ['broadcasts.create', [1, data], 'PUT', `${org}/broadcasts`, data],
    ['broadcasts.edit', [1, 2, data], 'PATCH', `${org}/broadcasts/2`, data],
    ['broadcasts.delete', [1, 2], 'DELETE', `${org}/broadcasts/2`],
    ['broadcasts.preview', [1, data], 'POST', `${org}/broadcasts/preview`, data],
    ['broadcasts.test', [1, 2, data], 'POST', `${org}/broadcasts/2/test`, data],
    ['broadcasts.send', [1, 2, data], 'POST', `${org}/broadcasts/2/send`, data],
    ['broadcasts.pause', [1, 2], 'POST', `${org}/broadcasts/2/pause`],
    ['broadcasts.resume', [1, 2], 'POST', `${org}/broadcasts/2/resume`],
    ['broadcasts.cancel', [1, 2], 'POST', `${org}/broadcasts/2/cancel`],
    ['broadcasts.recipients', [1, 2, { status: 'failed' }], 'GET', `${org}/broadcasts/2/recipients?status=failed`],
    ['exports.list', [1], 'GET', `${org}/exports`],
    ['exports.create', [1, data], 'PUT', `${org}/exports`, data],
    ['exports.delete', [1, 2], 'DELETE', `${org}/exports/2`],
    ['webchats.list', [1], 'GET', `${org}/webchats`],
    ['webchats.create', [1, data], 'PUT', `${org}/webchats`, data],
    ['webchats.edit', [1, 2, data], 'PATCH', `${org}/webchats/2`, data],
    ['webchats.delete', [1, 2], 'DELETE', `${org}/webchats/2`],
    ['connect.request', [{ client_id: 'c' }], 'GET', '/connect/request?client_id=c'],
    ['connect.answer', [data], 'POST', '/connect/answer', data],
    ['connect.connected', [], 'GET', '/connect/connected'],
    ['connect.disconnect', [2], 'DELETE', '/connect/connected/2'],
    ['connectApps.list', [1], 'GET', `${org}/connect-apps`],
    ['connectApps.create', [1, data], 'PUT', `${org}/connect-apps`, data],
    ['connectApps.edit', [1, 2, data], 'PATCH', `${org}/connect-apps/2`, data],
    ['connectApps.regenerateSecret', [1, 2], 'POST', `${org}/connect-apps/2/regenerate-secret`],
    ['connectApps.delete', [1, 2], 'DELETE', `${org}/connect-apps/2`],
    ['clientSites.list', [1], 'GET', `${org}/client-sites`],
    ['clientSites.set', [1, ['https://a.test']], 'PUT', `${org}/client-sites`, { sites: ['https://a.test'] }],
    ['chatEmbed.get', [1], 'GET', `${org}/chat-embed`],
    ['chatEmbed.edit', [1, { enabled: true }], 'PATCH', `${org}/chat-embed`, { enabled: true }],
    ['chatEmbed.session', [1, 'https://a.test'], 'POST', `${org}/chat-embed/session`, { site: 'https://a.test' }],
    ['chatEmbed.check', [1, 'https://a.test'], 'GET', '/public/chat-embed/1?site=https%3A%2F%2Fa.test'],
    ['leadSources.list', [1], 'GET', `${org}/lead-sources`],
    ['leadSources.create', [1, data], 'PUT', `${org}/lead-sources`, data],
    ['leadSources.edit', [1, 2, data], 'PATCH', `${org}/lead-sources/2`, data],
    ['leadSources.delete', [1, 2], 'DELETE', `${org}/lead-sources/2`],
    ['leadSources.replaceToken', [1, 2], 'POST', `${org}/lead-sources/2/token`],
    ['leadSources.entries', [1, 2, { page: 3 }], 'GET', `${org}/lead-sources/2/entries?page=3`],
    ['forms.list', [1], 'GET', `${org}/forms`],
    ['forms.get', [1, 2], 'GET', `${org}/forms/2`],
    ['forms.create', [1, data], 'PUT', `${org}/forms`, data],
    ['forms.edit', [1, 2, data], 'PATCH', `${org}/forms/2`, data],
    ['forms.delete', [1, 2], 'DELETE', `${org}/forms/2`],
    ['forms.submissions', [1, 2], 'GET', `${org}/forms/2/submissions`],
    ['publicForms.get', ['a.b', 'x y'], 'GET', '/public/a.b/forms/x%20y'],
    ['publicForms.submit', ['shop', 'contact', data], 'POST', '/public/shop/forms/contact/submit', data],
    ['publicWebchat.settings', ['k/1'], 'GET', '/public/webchat/k%2F1'],
    ['webhooks.deliveries', [1, 2, { page: 1 }], 'GET', `${org}/webhooks/2/deliveries?page=1`],
    ['webhooks.resend', [1, 2, 3], 'POST', `${org}/webhooks/2/deliveries/3/resend`],
    ['importSources.columns', [1, 2, data], 'PUT', `${org}/import-sources/2/columns`, data],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test.each([
    ['messages', ['k', 'tok', { after: 4 }], 'GET', '/public/webchat/k/messages?after=4'],
    ['send', ['k', 'tok', data], 'POST', '/public/webchat/k/messages'],
    ['email', ['k', 'tok', data], 'POST', '/public/webchat/k/email'],
    ['confirm', ['k', 'tok', data], 'POST', '/public/webchat/k/confirm'],
])('publicWebchat.%s sends the visitor token in a header', async (call, args, method, path) => {
    const { api, fetch } = client();

    await api.publicWebchat[call](...args);

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.headers['X-Webchat-Token']).toBe('tok');
});

test('a new visitor sends no token header, and the header does not stay', async () => {
    const { api, fetch } = client();

    await api.publicWebchat.send('k', null, data);
    await api.publicWebchat.messages('k', 'tok');
    await api.webchats.list(1);

    expect(fetch.mock.calls[0][1].headers).not.toHaveProperty('X-Webchat-Token');
    expect(fetch.mock.calls[2][1].headers).not.toHaveProperty('X-Webchat-Token');
});

test('a CSV file is uploaded and an export downloaded', async () => {
    const { api, fetch } = client();
    const form = new FormData();

    await api.importSources.upload(1, form);
    expect(fetch.mock.calls[0]).toEqual([`${BASE}/api/v1${org}/import-sources/csv`, expect.objectContaining({ method: 'POST', body: form })]);

    const file = client(() => new Response('a,b'));
    await expect((await file.api.exports.download(1, 2)).text()).resolves.toBe('a,b');
    expect(file.fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1${org}/exports/2/download`);
});

test.each([403, 404, 422, 429, 503])('a %s carries the reason the API gave', async (status) => {
    const { api } = client(() => new Response(
        JSON.stringify({ success: false, errors: { error: 'validations.webchat.closed' } }),
        { status },
    ));

    await expect(api.publicWebchat.send('k', null, {})).rejects.toMatchObject({ status, serverMessage: 'validations.webchat.closed' });
});
