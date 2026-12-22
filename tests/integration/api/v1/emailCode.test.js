import { api, registerTestUser, logout } from '../../../helpers.js';

// The code itself only reaches the mailbox, so a successful confirmation cannot be tested from here.
describe('Auth email code', () => {
    beforeAll(async () => {
        await registerTestUser();
    });

    afterAll(async () => {
        await logout();
    });

    test('requestEmailCode sends a code to a new account', async () => {
        await expect(api.auth.requestEmailCode()).resolves.toEqual({ already_verified: false });
    });

    test('a second code right away is refused', async () => {
        await expect(api.auth.requestEmailCode()).rejects.toMatchObject({ status: 429 });
    });

    test('confirmEmailCode rejects a wrong code', async () => {
        await expect(api.auth.confirmEmailCode({ code: 'wrong' })).rejects.toMatchObject({ status: 422 });
    });
});
