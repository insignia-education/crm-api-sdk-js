/** Google Analytics 4 and Search Console properties of an organization. */
export default class Seo {
    #client;
    constructor(client) { this.#client = client; }

    properties(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/seo/properties`); }
    /** Starts Google's sign-in to connect properties. */
    connect(organizationId)                    { return this.#client.post(`/organizations/${organizationId}/seo/connect`); }
    connectPicked(organizationId, data)        { return this.#client.post(`/organizations/${organizationId}/seo/connect/picked`, data); }
    deleteProperty(organizationId, propertyId) { return this.#client.del(`/organizations/${organizationId}/seo/properties/${propertyId}`); }
    /** params: { date_preset }. */
    report(organizationId, propertyId, params) { return this.#client.get(`/organizations/${organizationId}/seo/properties/${propertyId}/report`, params); }
}
