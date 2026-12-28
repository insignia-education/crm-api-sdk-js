import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };
const form = new FormData();

function client() {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

const O = '/organizations/1';

test.each([
    ['quotes', 'list', [1, { status: 'sent' }], 'GET', `${O}/quotes?status=sent`],
    ['quotes', 'get', [1, 2], 'GET', `${O}/quotes/2`],
    ['quotes', 'create', [1, data], 'PUT', `${O}/quotes`, data],
    ['quotes', 'edit', [1, 2, data], 'PATCH', `${O}/quotes/2`, data],
    ['quotes', 'delete', [1, 2], 'DELETE', `${O}/quotes/2`],
    ['quotes', 'send', [1, 2, data], 'POST', `${O}/quotes/2/send`, data],
    ['quotes', 'revoke', [1, 2], 'POST', `${O}/quotes/2/revoke`],
    ['quotes', 'pdf', [1, 2, { lang: 'es' }], 'GET', `${O}/quotes/2/pdf?lang=es`],
    ['quotes', 'deliveries', [1, 2], 'GET', `${O}/quotes/2/deliveries`],
    ['quotes', 'settings', [1], 'GET', `${O}/quote-settings`],
    ['quotes', 'saveSettings', [1, data], 'PATCH', `${O}/quote-settings`, data],
    ['quotes', 'receipts', [1, 2], 'GET', `${O}/quotes/2/receipts`],
    ['quotes', 'createReceipt', [1, 2, data], 'PUT', `${O}/quotes/2/receipts`, data],
    ['quotes', 'cancelReceipt', [1, 2, 3], 'POST', `${O}/quotes/2/receipts/3/cancel`],
    ['quotes', 'receiptPdf', [1, 2, 3], 'GET', `${O}/quotes/2/receipts/3/pdf`],
    ['quotes', 'payments', [1, { status: 'reported' }], 'GET', `${O}/quote-payments?status=reported`],
    ['quotes', 'verifyPayment', [1, 4], 'POST', `${O}/quote-payments/4/verify`],
    ['quotes', 'rejectPayment', [1, 4, data], 'POST', `${O}/quote-payments/4/reject`, data],
    ['invoices', 'providers', [1], 'GET', `${O}/invoicing/providers`],
    ['invoices', 'settings', [1], 'GET', `${O}/invoicing`],
    ['invoices', 'saveSettings', [1, data], 'PATCH', `${O}/invoicing`, data],
    ['invoices', 'check', [1], 'POST', `${O}/invoicing/check`],
    ['invoices', 'fiscalData', [1, { company_id: 7 }], 'GET', `${O}/fiscal-data?company_id=7`],
    ['invoices', 'saveFiscalData', [1, data], 'PUT', `${O}/fiscal-data`, data],
    ['invoices', 'byQuote', [1, 2], 'GET', `${O}/quotes/2/invoices`],
    ['invoices', 'issue', [1, 2], 'PUT', `${O}/quotes/2/invoices`],
    ['invoices', 'list', [1, { type: 'credit' }], 'GET', `${O}/invoices?type=credit`],
    ['invoices', 'pdf', [1, 5], 'GET', `${O}/invoices/5/pdf`],
    ['invoices', 'creditNote', [1, 5, data], 'POST', `${O}/invoices/5/credit-note`, data],
    ['invoices', 'void', [1, 5, data], 'POST', `${O}/invoices/5/void`, data],
    ['invoices', 'retry', [1, 5], 'POST', `${O}/invoices/5/retry`],
    ['publicQuotes', 'get', ['tok'], 'GET', '/public/quotes/tok'],
    ['publicQuotes', 'pdf', ['tok', { lang: 'en' }], 'GET', '/public/quotes/tok/pdf?lang=en'],
    ['publicQuotes', 'accept', ['tok', data], 'POST', '/public/quotes/tok/accept', data],
    ['publicQuotes', 'reject', ['tok', data], 'POST', '/public/quotes/tok/reject', data],
    ['publicQuotes', 'startPayment', ['tok', data], 'POST', '/public/quotes/tok/payments', data],
    ['publicQuotes', 'capturePayment', ['tok', 6], 'POST', '/public/quotes/tok/payments/6/capture'],
    ['publicPartnerBills', 'pdf', ['tok', { lang: 'es' }], 'GET', '/public/partner-bills/tok/pdf?lang=es'],
    ['salesGoals', 'list', [1, { month: '2027-01' }], 'GET', `${O}/goals?month=2027-01`],
    ['salesGoals', 'create', [1, data], 'PUT', `${O}/goals`, data],
    ['salesGoals', 'edit', [1, 2, data], 'PATCH', `${O}/goals/2`, data],
    ['salesGoals', 'delete', [1, 2], 'DELETE', `${O}/goals/2`],
    ['salesGoals', 'changes', [1], 'GET', `${O}/goals/changes`],
    ['calls', 'list', [1, { user_id: 0 }], 'GET', `${O}/calls?user_id=0`],
    ['calls', 'get', [1, 2], 'GET', `${O}/calls/2`],
    ['calls', 'create', [1, data], 'PUT', `${O}/calls`, data],
    ['calls', 'edit', [1, 2, data], 'PATCH', `${O}/calls/2`, data],
    ['calls', 'delete', [1, 2], 'DELETE', `${O}/calls/2`],
    ['importedConversations', 'list', [1, { customer_id: 3 }], 'GET', `${O}/imported-conversations?customer_id=3`],
    ['importedConversations', 'messages', [1, 8, { page: 2 }], 'GET', `${O}/imported-conversations/8/messages?page=2`],
    ['companies', 'duplicates', [1, { page: 2 }], 'GET', `${O}/companies/duplicates?page=2`],
    ['companies', 'merge', [1, data], 'POST', `${O}/companies/merge`, data],
    ['companies', 'merges', [1], 'GET', `${O}/companies/merges`],
    ['companies', 'undoMerge', [1, 9], 'POST', `${O}/companies/merges/9/undo`],
])('%s.%s calls its route', async (resource, call, args, method, path, body = null) => {
    const { api, fetch } = client();

    await api[resource][call](...args);

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test('a payment proof is uploaded as a form', async () => {
    const { api, fetch } = client();

    await api.publicQuotes.paymentProof('tok', 6, form);

    expect(fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1/public/quotes/tok/payments/6/proof`);
    expect(fetch.mock.calls[0][1]).toMatchObject({ method: 'POST', body: form });
});
