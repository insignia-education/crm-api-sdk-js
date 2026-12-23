/**
 * The domains campaigns are sent from. A domain: { id, domain, status: 'pending' | 'verified', verified_at,
 * checked_at, records: [{ check: 'ownership' | 'dkim' | 'spf' | 'dmarc', type, name, value, found }] }.
 */
export default class SendingDomains {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)             { return this.#client.get(`/organizations/${organizationId}/sending-domains`); }
    /** [{ id, domain }] of the verified ones, for who has can_send_broadcasts or can_edit_organization_data. */
    verified(organizationId)         { return this.#client.get(`/organizations/${organizationId}/sending-domains/verified`); }
    /** data: { domain }. Resolves to it with the DNS records to publish. */
    add(organizationId, data)        { return this.#client.put(`/organizations/${organizationId}/sending-domains`, data); }
    /** Looks for the records now. */
    check(organizationId, domainId)  { return this.#client.post(`/organizations/${organizationId}/sending-domains/${domainId}/check`); }
    delete(organizationId, domainId) { return this.#client.del(`/organizations/${organizationId}/sending-domains/${domainId}`); }
}
