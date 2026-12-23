import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client() {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['helpCenter.categories', [1], 'GET', '/organizations/1/help/categories'],
    ['helpCenter.createCategory', [1, data], 'PUT', '/organizations/1/help/categories', data],
    ['helpCenter.editCategory', [1, 2, data], 'PATCH', '/organizations/1/help/categories/2', data],
    ['helpCenter.deleteCategory', [1, 2], 'DELETE', '/organizations/1/help/categories/2'],
    ['helpCenter.articles', [1, { status: 'draft' }], 'GET', '/organizations/1/help/articles?status=draft'],
    ['helpCenter.article', [1, 2], 'GET', '/organizations/1/help/articles/2'],
    ['helpCenter.createArticle', [1, data], 'PUT', '/organizations/1/help/articles', data],
    ['helpCenter.editArticle', [1, 2, data], 'PATCH', '/organizations/1/help/articles/2', data],
    ['helpCenter.deleteArticle', [1, 2], 'DELETE', '/organizations/1/help/articles/2'],
    ['helpCenter.preview', [1, data], 'POST', '/organizations/1/help/preview', data],
    ['tickets.list', [1, { user_id: 0 }], 'GET', '/organizations/1/tickets?user_id=0'],
    ['tickets.get', [1, 2], 'GET', '/organizations/1/tickets/2'],
    ['tickets.create', [1, data], 'PUT', '/organizations/1/tickets', data],
    ['tickets.edit', [1, 2, data], 'PATCH', '/organizations/1/tickets/2', data],
    ['tickets.delete', [1, 2], 'DELETE', '/organizations/1/tickets/2'],
    ['tickets.reply', [1, 2, data], 'POST', '/organizations/1/tickets/2/messages', data],
    ['tickets.settings', [1], 'GET', '/organizations/1/tickets/settings'],
    ['tickets.saveSettings', [1, data], 'PATCH', '/organizations/1/tickets/settings', data],
    ['myTickets.list', [{ page: 2 }], 'GET', '/me/tickets?page=2'],
    ['myTickets.get', [3], 'GET', '/me/tickets/3'],
    ['myTickets.create', [data], 'POST', '/me/tickets', data],
    ['myTickets.reply', [3, data], 'POST', '/me/tickets/3/messages', data],
    ['organizations.onboarding', [1], 'GET', '/organizations/1/onboarding'],
    ['organizations.editOnboarding', [1, data], 'PATCH', '/organizations/1/onboarding', data],
    ['publicHelp.index', ['ac me', { language: 'es' }], 'GET', '/public/ac%20me/help?language=es'],
    ['publicHelp.category', ['acme', 'c-1-billing'], 'GET', '/public/acme/help/categories/c-1-billing'],
    ['publicHelp.article', ['acme', 'a/b'], 'GET', '/public/acme/help/articles/a%2Fb'],
    ['publicHelp.search', ['acme', { q: 'pay', language: 'en' }], 'GET', '/public/acme/help/search?q=pay&language=en'],
    ['publicHelp.vote', ['acme', 'pay', data], 'POST', '/public/acme/help/articles/pay/vote', data],
    ['publicHelp.sitemap', [{ page: 2 }], 'GET', '/public/help-articles?page=2'],
    ['publicContact.start', ['acme', data], 'POST', '/public/acme/contact/start', data],
    ['publicContact.confirm', ['acme', data], 'POST', '/public/acme/contact/confirm', data],
    ['publicTickets.open', ['acme', data], 'POST', '/public/acme/tickets', data],
    ['publicTickets.get', ['tok'], 'GET', '/public/tickets/tok'],
    ['publicTickets.reply', ['tok', data], 'POST', '/public/tickets/tok/messages', data],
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
    ['tickets.reply', [1, 2], '/organizations/1/tickets/2/messages'],
    ['myTickets.create', [], '/me/tickets'],
    ['myTickets.reply', [3], '/me/tickets/3/messages'],
    ['publicTickets.open', ['acme'], '/public/acme/tickets'],
    ['publicTickets.reply', ['tok'], '/public/tickets/tok/messages'],
])('%s sends files as multipart', async (name, args, path) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');
    const form = new FormData();

    await api[resource][call](...args, form);

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe('POST');
    expect(options.body).toBe(form);
    expect(options.headers['Content-Type']).toBeUndefined();
});

test.each([
    ['tickets.filePath', [1, 2, 3], '/organizations/1/tickets/2/files/3'],
    ['myTickets.filePath', [2, 3], '/me/tickets/2/files/3'],
    ['publicTickets.filePath', ['tok', 3], '/public/tickets/tok/files/3'],
])('%s is a path on the API', (name, args, path) => {
    const [resource, call] = name.split('.');

    expect(client().api[resource][call](...args)).toBe(path);
});
