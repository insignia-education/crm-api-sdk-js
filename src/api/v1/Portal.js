/** The signed-in customer's own area. */
export default class Portal {
    #client;
    constructor(client) { this.#client = client; }

    /** Agrees to share the customer's data with { organization_id }. */
    acceptOrganizationConsent(data) { return this.#client.post('/portal/organization-consent', data); }
}
