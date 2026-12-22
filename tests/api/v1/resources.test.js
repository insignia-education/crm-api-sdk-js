import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

test.each([
    ['auth.loginOrRegister', ['a@b.co'], 'GET', '/auth/login-register-check?email=a%40b.co'],
    ['auth.register', [data], 'PUT', '/auth/register', data],
    ['auth.login', [data], 'POST', '/auth/login', data],
    ['auth.googleLogin', [data], 'POST', '/auth/google', data],
    ['auth.twoFactor', [data], 'POST', '/auth/2fa', data],
    ['auth.refresh', [], 'POST', '/auth/refresh'],
    ['auth.logout', [], 'POST', '/auth/logout'],
    ['auth.user', [], 'GET', '/auth/user'],
    ['auth.facebookLogin', [data], 'POST', '/auth/facebook', data],
    ['auth.forgotPassword', [data], 'PUT', '/auth/forgot-password', data],
    ['auth.resetPassword', [data], 'POST', '/auth/reset-password', data],
    ['auth.webauthnLoginOptions', [], 'PUT', '/auth/webauthn/login/options'],
    ['auth.webauthnLogin', [data], 'POST', '/auth/webauthn/login', data],
    ['auth.registerCustomerCheck', [data], 'GET', '/auth/register-customer/check?key=val'],
    ['auth.registerCustomer', [data], 'PUT', '/auth/register-customer', data],
    ['auth.loginCustomer', [data], 'PUT', '/auth/register-customer/login', data],
    ['auth.registerCustomerGoogle', [data], 'PUT', '/auth/register-customer/google', data],
    ['customerAuth.requestLoginLink', [data], 'PUT', '/customer-auth/login-link', data],
    ['customerAuth.consumeLoginLink', [data], 'POST', '/customer-auth/login-link/consume', data],
    ['portal.acceptOrganizationConsent', [data], 'POST', '/portal/organization-consent', data],
    ['broadcasting.auth', [data], 'POST', '/broadcasting/auth', data],
    ['users.customerProfile', ['me'], 'GET', '/users/me/customer-profile'],
    ['users.get', ['me'], 'GET', '/users/me'],
    ['users.edit', ['me', data], 'PATCH', '/users/me', data],
    ['users.organizations', ['me'], 'GET', '/users/me/organizations'],
    ['twoFactor.status', [], 'GET', '/2fa/status'],
    ['twoFactor.setup', [], 'POST', '/2fa/setup'],
    ['twoFactor.enable', [data], 'POST', '/2fa/enable', data],
    ['twoFactor.disable', [data], 'POST', '/2fa/disable', data],
    ['webauthn.registerOptions', [], 'POST', '/webauthn/register/options'],
    ['webauthn.register', ['cred', 'key'], 'POST', '/webauthn/register', { credential: 'cred', name: 'key' }],
    ['webauthn.credentials', [], 'GET', '/webauthn/credentials'],
    ['webauthn.deleteCredential', [7], 'DELETE', '/webauthn/credentials/7'],
    ['conversations.mine', [1, { page: 2 }], 'GET', '/organizations/1/conversations/mine?page=2'],
    ['conversations.get', [1, 2], 'GET', '/organizations/1/conversations/2'],
    ['conversations.get', [1, 2, { send_event: true }], 'GET', '/organizations/1/conversations/2?send_event=true'],
    ['conversations.create', [1, data], 'PUT', '/organizations/1/conversations', data],
    ['conversations.markAsRead', [1, 2], 'POST', '/organizations/1/conversations/2/read'],
    ['conversations.assign', [1, 2, data], 'POST', '/organizations/1/conversations/2/assign', data],
    ['conversations.sendMessage', [1, 2, data], 'POST', '/organizations/1/conversations/2/messages', data],
    ['conversations.reactToMessage', [1, 2, 3, data], 'POST', '/organizations/1/conversations/2/messages/3/react', data],
    ['contacts.list', [1, { search: 'ann', page: undefined }], 'GET', '/organizations/1/customers?search=ann'],
    ['contacts.full', [1, 2], 'GET', '/organizations/1/customers/2/full'],
    ['contacts.extraFields', [1, 2], 'GET', '/organizations/1/customers/2/extra-fields'],
    ['contacts.conversations', [1, 2, { page: 1 }], 'GET', '/organizations/1/customers/2/conversations?page=1'],
    ['contacts.edit', [1, 2, data], 'PATCH', '/organizations/1/customers/2', data],
    ['contacts.delete', [1, 2], 'DELETE', '/organizations/1/customers/2'],
    ['contacts.invite', [1, 2, data], 'POST', '/organizations/1/customers/2/invite', data],
    ['contacts.addEmail', [1, 2, data], 'POST', '/organizations/1/customers/2/email/add', data],
    ['contacts.confirmEmail', [1, 2, data], 'POST', '/organizations/1/customers/2/email/confirm', data],
    ['contacts.tags', [1, 2], 'GET', '/organizations/1/customers/2/tags'],
    ['contacts.addTag', [1, 2, data], 'PUT', '/organizations/1/customers/2/tags', data],
    ['contacts.removeTag', [1, 2, 3], 'DELETE', '/organizations/1/customers/2/tags/3'],
    ['customers.get', [2], 'GET', '/customers/2'],
    ['customers.edit', [2, data], 'PATCH', '/customers/2', data],
    ['customers.extraFields', [2], 'GET', '/customers/2/extra-fields'],
    ['customers.setExtraField', [2, 3, data], 'PUT', '/customers/2/extra-fields/3', data],
    ['customers.deleteExtraField', [2, 3, 4], 'DELETE', '/customers/2/extra-fields/3/4'],
    ['tags.list', [1], 'GET', '/organizations/1/tags'],
    ['tags.create', [1, data], 'PUT', '/organizations/1/tags', data],
    ['tags.edit', [1, 2, data], 'PATCH', '/organizations/1/tags/2', data],
    ['tags.delete', [1, 2], 'DELETE', '/organizations/1/tags/2'],
    ['tags.toggle', [1, 2, 3, data], 'POST', '/organizations/1/tags/2/customers/3', data],
    ['quickResponses.list', [1], 'GET', '/organizations/1/quick-responses'],
    ['quickResponses.list', [1, { only_organization: 1 }], 'GET', '/organizations/1/quick-responses?only_organization=1'],
    ['quickResponses.create', [1, data], 'PUT', '/organizations/1/quick-responses', data],
    ['quickResponses.edit', [1, 2, data], 'PATCH', '/organizations/1/quick-responses/2', data],
    ['quickResponses.delete', [1, 2], 'DELETE', '/organizations/1/quick-responses/2'],
    ['extraFields.list', [1], 'GET', '/organizations/1/extra-fields'],
    ['extraFields.create', [1, data], 'PUT', '/organizations/1/extra-fields', data],
    ['extraFields.edit', [1, 2, data], 'PATCH', '/organizations/1/extra-fields/2', data],
    ['extraFields.toggle', [1, 2, data], 'POST', '/organizations/1/extra-fields/2/toggle', data],
    ['extraFields.delete', [1, 2], 'DELETE', '/organizations/1/extra-fields/2'],
    ['files.list', [{ directory: '/a', page: 1 }], 'GET', '/files?directory=%2Fa&page=1'],
    ['files.createDirectory', [data], 'PUT', '/files/directory', data],
    ['files.get', [2], 'GET', '/files/2'],
    ['files.update', [2, data], 'PATCH', '/files/2', data],
    ['files.delete', [2], 'DELETE', '/files/2'],
    ['files.delete', [2, true], 'DELETE', '/files/2?s3=1'],
    ['files.organizationList', [1, { page: 2 }], 'GET', '/organizations/1/files?page=2'],
    ['files.organizationDelete', [1, 2], 'DELETE', '/organizations/1/files/2'],
    ['organizations.mine', [], 'GET', '/organizations/mine'],
    ['organizations.search', [1, { q: 'an' }], 'GET', '/organizations/1/search?q=an'],
    ['portal.extraFields', [], 'GET', '/portal/extra-fields'],
    ['portal.deleteExtraField', [4], 'DELETE', '/portal/extra-fields/4'],
// The default matters: without it Jest hands rows with no body its done callback in that place.
])('%s', async (name, args, method, path, body = undefined) => {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    const api = new CrmApiV1(BASE).configure({ fetch });
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body && JSON.stringify(body));
});

test.each([
    ['files.upload', [], '/files/upload'],
    ['conversations.sendMessage', [1, 2], '/organizations/1/conversations/2/messages'],
])('%s sends a FormData as it is', async (name, args, path) => {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    const api = new CrmApiV1(BASE).configure({ fetch });
    const [resource, call] = name.split('.');
    const form = new FormData();

    await expect(api[resource][call](...args, form)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe('POST');
    expect(options.body).toBe(form);
    expect(options.headers['Content-Type']).toBeUndefined();
});
