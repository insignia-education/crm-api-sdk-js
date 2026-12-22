/** Numbers about an organization. Date ranges are { from, to } as Y-m-d, both included. */
export default class Reports {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { provider, from, to }. */
    aiUsage(organizationId, params)       { return this.#client.get(`/organizations/${organizationId}/reports/ai-usage`, params); }
    /** The organization's AI usage as a whole. */
    usage(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/ai-usage`, params); }
    conversations(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/reports/conversations`, params); }
    /** The connected social accounts. */
    social(organizationId)                { return this.#client.get(`/organizations/${organizationId}/reports/social`); }
    /** params: { instagram_id, from, to }. */
    instagram(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/reports/instagram`, params); }
    instagramAudience(organizationId, params)  { return this.#client.get(`/organizations/${organizationId}/reports/instagram/audience`, params); }
    /** params: { instagram_id, timezone }. */
    instagramBestTimes(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/reports/instagram/best-times`, params); }
    /** data: { instagram_id }. */
    instagramSync(organizationId, data)   { return this.#client.post(`/organizations/${organizationId}/reports/instagram/sync`, data); }
}
