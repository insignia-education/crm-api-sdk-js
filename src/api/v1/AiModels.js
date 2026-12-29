/** The AI models organizations may use: administrators set them and their prices, organizations buy them. */
export default class AiModels {
    #client;
    constructor(client) { this.#client = client; }

    providers()            { return this.#client.get('/admin/ai-models/providers'); }
    /** The models a provider offers right now. */
    live(providerId)       { return this.#client.get(`/admin/ai-models/providers/${providerId}/live`); }
    list()                 { return this.#client.get('/admin/ai-models'); }
    enable(data)           { return this.#client.post('/admin/ai-models', data); }
    edit(aiModelId, data)  { return this.#client.put(`/admin/ai-models/${aiModelId}`, data); }

    /**
     * The models on sale for an organization: USD per million tokens (our fee included) and `balance`, the USD it has
     * left of each. Buy more with `ai_tokens: { [id]: usd }` in a quote or payment (`billing.quotePayment`).
     */
    forOrganization(organizationId) { return this.#client.get(`/organizations/${organizationId}/ai-models`); }
}
