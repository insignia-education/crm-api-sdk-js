/**
 * What organizations hold about the signed-in person, who needs a verified email. One entry per organization:
 * { organization: { id, name, username }, since, name, contacts: [{ type, value }], records: { kind: count },
 * email_marketing: null | { allowed, email, chosen_by_me, chosen_at } }.
 */
export default class MyData {
    #client;
    constructor(client) { this.#client = client; }

    organizations()                             { return this.#client.get('/me/organization-data'); }
    /** Whether that organization may send the person marketing emails. Resolves to its entry. */
    setEmailMarketing(organizationId, allowed)  { return this.#client.put(`/me/organization-data/${organizationId}/email-marketing`, { allowed }); }
}
