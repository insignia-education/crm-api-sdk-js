import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };

function client(response = () => new Response('{"success":true,"response":{"id":1}}')) {
    const fetch = jest.fn(async () => response());
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

const org = '/organizations/1';

test.each([
    ['reports.forecast', [1, { from: '2026-01', month: 'unforecast' }], 'GET', `${org}/reports/forecast?from=2026-01&month=unforecast`],
    ['reports.forecastHistory', [1, { months: 6 }], 'GET', `${org}/reports/forecast/history?months=6`],
    ['pipelines.stageProbabilities', [1, 2], 'GET', `${org}/pipelines/2/stage-probabilities`],
    ['emailMarketing.status', [1], 'GET', `${org}/email-marketing`],
    ['sendingDomains.list', [1], 'GET', `${org}/sending-domains`],
    ['sendingDomains.add', [1, data], 'PUT', `${org}/sending-domains`, data],
    ['sendingDomains.check', [1, 2], 'POST', `${org}/sending-domains/2/check`],
    ['sendingDomains.delete', [1, 2], 'DELETE', `${org}/sending-domains/2`],
    ['alerts.list', [1], 'GET', `${org}/alerts`],
    ['alerts.create', [1, data], 'PUT', `${org}/alerts`, data],
    ['alerts.edit', [1, 2, data], 'PATCH', `${org}/alerts/2`, data],
    ['alerts.delete', [1, 2], 'DELETE', `${org}/alerts/2`],
    ['alerts.mine', [{ language: 'es' }], 'GET', '/users/me/alerts?language=es'],
    ['alerts.answerMine', [2, 'close'], 'POST', '/users/me/alerts/2', { action: 'close' }],
    ['alerts.onSite', ['a b', { language: 'en' }], 'GET', '/public/a%20b/alerts?language=en'],
    ['alerts.answerOnSite', ['a b', 2, 'snooze'], 'POST', '/public/a%20b/alerts/2', { action: 'snooze' }],
    ['sendingDomains.verified', [1], 'GET', `${org}/sending-domains/verified`],
    ['privacyRequests.list', [1, { customer_id: 4 }], 'GET', `${org}/privacy-requests?customer_id=4`],
    ['privacyRequests.get', [1, 2], 'GET', `${org}/privacy-requests/2`],
    ['privacyRequests.preview', [1, 4], 'GET', `${org}/customers/4/privacy-requests/preview`],
    ['privacyRequests.create', [1, 4, data], 'PUT', `${org}/customers/4/privacy-requests`, data],
    ['myData.organizations', [], 'GET', '/me/organization-data'],
    ['myData.setEmailMarketing', [1, false], 'PUT', '/me/organization-data/1/email-marketing', { allowed: false }],
    ['emailTemplates.list', [1, { page: 2 }], 'GET', `${org}/email-templates?page=2`],
    ['emailTemplates.get', [1, 2], 'GET', `${org}/email-templates/2`],
    ['emailTemplates.create', [1, data], 'PUT', `${org}/email-templates`, data],
    ['emailTemplates.edit', [1, 2, data], 'PATCH', `${org}/email-templates/2`, data],
    ['emailTemplates.delete', [1, 2], 'DELETE', `${org}/email-templates/2`],
    ['emailTemplates.preview', [1, data], 'POST', `${org}/email-templates/preview`, data],
    ['emailConsents.list', [1, { customer_id: 4 }], 'GET', `${org}/email-consents?customer_id=4`],
    ['emailConsents.record', [1, data], 'PUT', `${org}/email-consents`, data],
    ['emailConsents.withdraw', [1, 2], 'DELETE', `${org}/email-consents/2`],
])('%s calls its route', async (name, args, method, path, body = null) => {
    const { api, fetch } = client();
    const [resource, call] = name.split('.');

    await expect(api[resource][call](...args)).resolves.toEqual({ id: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test('the forecast downloads as a CSV file', async () => {
    const { api, fetch } = client(() => new Response('a,b'));

    await api.reports.csv(1, 'forecast', { lang: 'es' });

    expect(fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1${org}/reports/forecast?lang=es&format=csv`);
});

test('a contact\'s export downloads as a file', async () => {
    const { api, fetch } = client(() => new Response('zip'));

    await expect(api.privacyRequests.download(1, 2)).resolves.toBeInstanceOf(Blob);

    expect(fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1${org}/privacy-requests/2/download`);
});

test('an organization\'s invoice downloads as a file', async () => {
    const { api, fetch } = client(() => new Response('zip'));

    await expect(api.billing.invoicePdf(1, 2, { lang: 'es' })).resolves.toBeInstanceOf(Blob);

    expect(fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1${org}/payments/2/invoice?lang=es`);
});

test.each([401, 403, 422, 503])('a refused forecast or campaign call rejects with %i and the reason', async (status) => {
    const { api } = client(() => new Response('{"error":"validations.email_marketing.unavailable"}', { status }));

    await expect(api.emailTemplates.create(1, {})).rejects.toMatchObject({ status, serverMessage: 'validations.email_marketing.unavailable' });
    await expect(api.reports.forecast(1)).rejects.toMatchObject({ status });
});
