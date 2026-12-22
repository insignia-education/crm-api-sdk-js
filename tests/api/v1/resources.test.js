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
