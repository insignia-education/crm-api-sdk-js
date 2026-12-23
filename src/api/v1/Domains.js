/** An organization's store on its own domain. */
export default class Domains {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)             { return this.#client.get(`/organizations/${organizationId}/domains`); }
    /** data: { host }. */
    add(organizationId, data)        { return this.#client.post(`/organizations/${organizationId}/domains`, data); }
    check(organizationId, domainId)  { return this.#client.post(`/organizations/${organizationId}/domains/${domainId}/check`); }
    remove(organizationId, domainId) { return this.#client.del(`/organizations/${organizationId}/domains/${domainId}`); }
    /** Public: which store a host shows. params: { host }. */
    storefront(params)               { return this.#client.get('/storefront', params); }
}
