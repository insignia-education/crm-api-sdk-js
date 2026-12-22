/** The AI models organizations may use, for administrators. */
export default class AiModels {
    #client;
    constructor(client) { this.#client = client; }

    providers()            { return this.#client.get('/admin/ai-models/providers'); }
    /** The models a provider offers right now. */
    live(providerId)       { return this.#client.get(`/admin/ai-models/providers/${providerId}/live`); }
    list()                 { return this.#client.get('/admin/ai-models'); }
    enable(data)           { return this.#client.post('/admin/ai-models', data); }
    edit(aiModelId, data)  { return this.#client.put(`/admin/ai-models/${aiModelId}`, data); }
}
