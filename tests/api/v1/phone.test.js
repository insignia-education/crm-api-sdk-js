import CrmApiV1 from '../../../src/api/v1/index.js';

const BASE = 'http://localhost:8002';
const data = { key: 'val' };
const O = '/organizations/1';

function client() {
    const fetch = jest.fn(async () => new Response('{"success":true,"response":{"id":1}}'));
    return { api: new CrmApiV1(BASE).configure({ fetch }), fetch };
}

test.each([
    ['phoneAccounts', 'twilio', [1], 'GET', `${O}/twilio`],
    ['phoneAccounts', 'saveTwilio', [1, data], 'PUT', `${O}/twilio`, data],
    ['phoneAccounts', 'checkTwilio', [1], 'POST', `${O}/twilio/check`],
    ['phoneAccounts', 'deleteTwilio', [1], 'DELETE', `${O}/twilio`],
    ['phoneAccounts', 'elevenlabs', [1], 'GET', `${O}/elevenlabs`],
    ['phoneAccounts', 'saveElevenlabs', [1, data], 'PUT', `${O}/elevenlabs`, data],
    ['phoneAccounts', 'checkElevenlabs', [1], 'POST', `${O}/elevenlabs/check`],
    ['phoneAccounts', 'deleteElevenlabs', [1], 'DELETE', `${O}/elevenlabs`],
    ['phoneNumbers', 'list', [1], 'GET', `${O}/phone-numbers`],
    ['phoneNumbers', 'sync', [1], 'POST', `${O}/phone-numbers/sync`],
    ['phoneNumbers', 'edit', [1, 2, data], 'PATCH', `${O}/phone-numbers/2`, data],
    ['voiceAgents', 'list', [1], 'GET', `${O}/voice-agents`],
    ['voiceAgents', 'create', [1, data], 'PUT', `${O}/voice-agents`, data],
    ['voiceAgents', 'edit', [1, 2, data], 'PATCH', `${O}/voice-agents/2`, data],
    ['voiceAgents', 'delete', [1, 2], 'DELETE', `${O}/voice-agents/2`],
    ['calls', 'token', [1], 'POST', `${O}/calls/token`],
    ['calls', 'outbound', [1, data], 'POST', `${O}/calls/outbound`, data],
    ['calls', 'transfer', [1, 2, data], 'POST', `${O}/calls/2/transfer`, data],
    ['calls', 'hangup', [1, 2], 'POST', `${O}/calls/2/hangup`],
    ['calls', 'transcript', [1, 2], 'GET', `${O}/calls/2/transcript`],
    ['callConsents', 'list', [1, 3], 'GET', `${O}/call-consents?customer_id=3`],
    ['callConsents', 'create', [1, data], 'PUT', `${O}/call-consents`, data],
    ['callConsents', 'withdraw', [1, 4], 'DELETE', `${O}/call-consents/4`],
    ['whatsappCalls', 'mode', [1, 5], 'GET', `${O}/whatsapps/5/calling-mode`],
    ['whatsappCalls', 'setMode', [1, 5, data], 'POST', `${O}/whatsapps/5/calling-mode`, data],
    ['whatsappCalls', 'askPermission', [1, 5, data], 'POST', `${O}/whatsapps/5/call-permission`, data],
    ['whatsappCalls', 'call', [1, 5, data], 'POST', `${O}/whatsapps/5/calls`, data],
    ['whatsappCalls', 'session', [1, 2], 'GET', `${O}/calls/2/whatsapp/session`],
    ['whatsappCalls', 'accept', [1, 2, data], 'POST', `${O}/calls/2/whatsapp/accept`, data],
    ['whatsappCalls', 'reject', [1, 2], 'POST', `${O}/calls/2/whatsapp/reject`],
    ['whatsappCalls', 'terminate', [1, 2], 'POST', `${O}/calls/2/whatsapp/terminate`],
    ['sms', 'preview', [1, data], 'POST', `${O}/sms/preview`, data],
    ['sms', 'startConversation', [1, data], 'PUT', `${O}/sms/conversations`, data],
])('%s.%s calls its route', async (resource, call, args, method, path, body = null) => {
    const { api, fetch } = client();

    await api[resource][call](...args);

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${BASE}/api/v1${path}`);
    expect(options.method).toBe(method);
    expect(options.body).toBe(body ? JSON.stringify(body) : undefined);
});

test('a recording is downloaded as a file', async () => {
    const fetch = jest.fn(async () => new Response('mp3'));
    const api = new CrmApiV1(BASE).configure({ fetch });

    const audio = await api.calls.recording(1, 2);

    expect(fetch.mock.calls[0][0]).toBe(`${BASE}/api/v1${O}/calls/2/recording`);
    expect(await audio.text()).toBe('mp3');
});

test.each([
    [401, null],
    [403, null],
    [422, 'validations.call.no_consent'],
])('a refusal of %i reaches the caller with the reason', async (status, reason) => {
    const fetch = jest.fn(async () => new Response(JSON.stringify({ success: false, errors: { error: reason } }), { status }));
    const api = new CrmApiV1(BASE).configure({ fetch });

    await expect(api.calls.outbound(1, {})).rejects.toMatchObject({ status, serverMessage: reason });
});
