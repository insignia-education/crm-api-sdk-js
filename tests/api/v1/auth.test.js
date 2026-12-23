import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';

function mockFetch(response) {
    return jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        text: () => Promise.resolve(JSON.stringify({ success: true, response })),
    });
}

afterEach(() => {
    delete global.fetch;
});

describe('Auth email code', () => {
    test('requestEmailCode() posts with no body', async () => {
        global.fetch = mockFetch({ already_verified: false });

        const result = await new CrmApiV1(BASE).auth.requestEmailCode();

        const [url, options] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/api/v1/auth/email/code`);
        expect(options.method).toBe('POST');
        expect(options.body).toBeUndefined();
        expect(result).toEqual({ already_verified: false });
    });

    test('confirmEmailCode() posts the code', async () => {
        global.fetch = mockFetch({ success: 'ok' });

        const result = await new CrmApiV1(BASE).auth.confirmEmailCode({ code: '123456' });

        const [url, options] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/api/v1/auth/email/code/confirm`);
        expect(options.method).toBe('POST');
        expect(options.body).toBe(JSON.stringify({ code: '123456' }));
        expect(result).toEqual({ success: 'ok' });
    });
});
