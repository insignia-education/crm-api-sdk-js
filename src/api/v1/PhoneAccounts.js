/** The organization's own Twilio and ElevenLabs accounts. Secrets are sent, never returned. */
export default class PhoneAccounts {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest) { return `/organizations/${organizationId}/${rest}`; }

    /** null when not connected. */
    twilio(organizationId)               { return this.#client.get(this.#path(organizationId, 'twilio')); }
    /** data: { account_sid, api_key_sid, api_key_secret, auth_token, recording_days }. Blank fields keep what is stored. */
    saveTwilio(organizationId, data)     { return this.#client.put(this.#path(organizationId, 'twilio'), data); }
    checkTwilio(organizationId)          { return this.#client.post(this.#path(organizationId, 'twilio/check')); }
    deleteTwilio(organizationId)         { return this.#client.del(this.#path(organizationId, 'twilio')); }

    /** null when not connected; webhook_url is the post-call webhook to set in ElevenLabs. */
    elevenlabs(organizationId)           { return this.#client.get(this.#path(organizationId, 'elevenlabs')); }
    /** data: { api_key, webhook_secret }. Blank fields keep what is stored. */
    saveElevenlabs(organizationId, data) { return this.#client.put(this.#path(organizationId, 'elevenlabs'), data); }
    checkElevenlabs(organizationId)      { return this.#client.post(this.#path(organizationId, 'elevenlabs/check')); }
    deleteElevenlabs(organizationId)     { return this.#client.del(this.#path(organizationId, 'elevenlabs')); }
}
