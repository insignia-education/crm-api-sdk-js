/**
 * Calls on the organization's WhatsApp numbers. In the people mode the browser is one end: it sends and receives
 * session descriptions (sdp), and `calls.{organizationId}` broadcasts PhoneCallUpdated.
 */
export default class WhatsappCalls {
    #client;
    constructor(client) { this.#client = client; }

    #number(organizationId, whatsappId, rest) { return `/organizations/${organizationId}/whatsapps/${whatsappId}/${rest}`; }
    #call(organizationId, callId, rest) { return `/organizations/${organizationId}/calls/${callId}/whatsapp/${rest}`; }

    /** { whatsapp_id, mode: 'off' | 'people' | 'agent_import' | 'agent_sip', agent_id, permission_template, permission_template_language }. */
    mode(organizationId, whatsappId)             { return this.#client.get(this.#number(organizationId, whatsappId, 'calling-mode')); }
    setMode(organizationId, whatsappId, data)    { return this.#client.post(this.#number(organizationId, whatsappId, 'calling-mode'), data); }
    /** data: { customer_id }. Only inside the 24 hour window. */
    askPermission(organizationId, whatsappId, data) { return this.#client.post(this.#number(organizationId, whatsappId, 'call-permission'), data); }
    /** data: { customer_id, sdp: the browser's offer, in the people mode }. Resolves to the call. */
    call(organizationId, whatsappId, data)       { return this.#client.post(this.#number(organizationId, whatsappId, 'calls'), data); }

    /** { status, sdp_type, sdp } of a live call. */
    session(organizationId, callId)              { return this.#client.get(this.#call(organizationId, callId, 'session')); }
    /** data: { sdp: the browser's answer }. */
    accept(organizationId, callId, data)         { return this.#client.post(this.#call(organizationId, callId, 'accept'), data); }
    reject(organizationId, callId)               { return this.#client.post(this.#call(organizationId, callId, 'reject')); }
    terminate(organizationId, callId)            { return this.#client.post(this.#call(organizationId, callId, 'terminate')); }
}
