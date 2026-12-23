/** ElevenLabs agents that take and place calls. llm_url is returned only when it is made. */
export default class VoiceAgents {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/voice-agents${rest}`; }

    list(organizationId)                 { return this.#client.get(this.#path(organizationId)); }
    /** data: { title, assistant_id, elevenlabs_agent_id (to link one), prompt, first_message, voice_id, language: 'es' | 'en' }. */
    create(organizationId, data)         { return this.#client.put(this.#path(organizationId), data); }
    /** data: { title, assistant_id, new_token }. */
    edit(organizationId, agentId, data)  { return this.#client.patch(this.#path(organizationId, `/${agentId}`), data); }
    delete(organizationId, agentId)      { return this.#client.del(this.#path(organizationId, `/${agentId}`)); }
}
