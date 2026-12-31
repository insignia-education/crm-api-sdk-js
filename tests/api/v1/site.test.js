import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client() {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['site.entries', [1, { type: 'post' }], 'GET', '/organizations/1/site/entries?type=post'],
    ['site.entry', [1, 2], 'GET', '/organizations/1/site/entries/2'],
    ['site.createEntry', [1, data], 'PUT', '/organizations/1/site/entries', data],
    ['site.editEntry', [1, 2, data], 'PATCH', '/organizations/1/site/entries/2', data],
    ['site.comments', [1, { page: 2 }], 'GET', '/organizations/1/site/comments?page=2'],
    ['site.hideComment', [1, 2], 'PATCH', '/organizations/1/site/comments/2', { hidden: true }],
    ['site.hideComment', [1, 2, false], 'PATCH', '/organizations/1/site/comments/2', { hidden: false }],
    ['site.deleteComment', [1, 2], 'DELETE', '/organizations/1/site/comments/2'],
    ['publicSite.comments', ['a b', 2, { page: 2 }], 'GET', '/public/a%20b/site/entries/2/comments?page=2'],
    ['myComments.thread', [2, { language: 'es' }], 'GET', '/users/me/site-comments/entries/2?language=es'],
    ['myComments.create', [2, data], 'POST', '/users/me/site-comments/entries/2', data],
    ['myComments.delete', [3], 'DELETE', '/users/me/site-comments/3'],
    ['site.deleteEntry', [1, 2], 'DELETE', '/organizations/1/site/entries/2'],
    ['site.publish', [1, 2, data], 'POST', '/organizations/1/site/entries/2/publish', data],
    ['site.unpublish', [1, 2], 'POST', '/organizations/1/site/entries/2/unpublish'],
    ['site.preview', [1, 2, data], 'POST', '/organizations/1/site/entries/2/preview', data],
    ['site.versions', [1, 2], 'GET', '/organizations/1/site/entries/2/versions'],
    ['site.restoreVersion', [1, 2, 3], 'POST', '/organizations/1/site/entries/2/versions/3/restore'],
    ['site.options', [1], 'GET', '/organizations/1/site/options'],
    ['site.categories', [1], 'GET', '/organizations/1/site/categories'],
    ['site.createCategory', [1, data], 'PUT', '/organizations/1/site/categories', data],
    ['site.editCategory', [1, 2, data], 'PATCH', '/organizations/1/site/categories/2', data],
    ['site.deleteCategory', [1, 2], 'DELETE', '/organizations/1/site/categories/2'],
    ['site.defaults', [1], 'GET', '/organizations/1/site/defaults'],
    ['site.customizeDefault', [1, 'terms'], 'POST', '/organizations/1/site/defaults/terms'],
    ['site.usage', [1], 'GET', '/organizations/1/site/usage'],
    ['site.menus', [1], 'GET', '/organizations/1/site/menus'],
    ['site.createMenu', [1, data], 'PUT', '/organizations/1/site/menus', data],
    ['site.editMenu', [1, 2, data], 'PATCH', '/organizations/1/site/menus/2', data],
    ['site.deleteMenu', [1, 2], 'DELETE', '/organizations/1/site/menus/2'],
    ['site.settings', [1], 'GET', '/organizations/1/site/settings'],
    ['site.saveSettings', [1, data], 'PATCH', '/organizations/1/site/settings', data],
    ['publicSite.get', ['ac me', { language: 'es' }], 'GET', '/public/ac%20me/site?language=es'],
    ['publicSite.page', ['acme', 'a/b'], 'GET', '/public/acme/site/pages/a%2Fb'],
    ['publicSite.posts', ['acme', { page: 2 }], 'GET', '/public/acme/site/posts?page=2'],
    ['publicSite.post', ['acme', 'hi'], 'GET', '/public/acme/site/posts/hi'],
    ['publicSite.fixed', ['acme', 'terms', { language: 'es' }], 'GET', '/public/acme/site/fixed/terms?language=es'],
    ['publicSite.projects', ['acme', { page: 2 }], 'GET', '/public/acme/site/projects?page=2'],
    ['publicSite.project', ['acme', 'house'], 'GET', '/public/acme/site/projects/house'],
    ['publicSite.preview', ['tok', { language: 'en' }], 'GET', '/public/site-preview/tok?language=en'],
    ['publicSite.sitemap', [], 'GET', '/public/site-sitemap'],
    ['publicSite.view', ['acme', 4], 'POST', '/public/acme/site/entries/4/view'],
    ['adminSite.block', [data], 'POST', '/admin/site/block', data],
    ['adminSite.blocked', [{ page: 2 }], 'GET', '/admin/site/blocked?page=2'],
    ['adminSite.unblock', [4], 'POST', '/admin/site/4/unblock'],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    expect(fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1${path}`);
    expect(fetch.mock.calls[0][1].method).toBe(method);
    expect(fetch.mock.calls[0][1].body).toBe(body ? JSON.stringify(body) : undefined);
});
