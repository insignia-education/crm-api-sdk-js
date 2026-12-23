/** The people who work in an organization. */
export default class Members {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { page, per_page, search }. */
    list(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/users`, params); }
    count(organizationId)               { return this.#client.get(`/organizations/${organizationId}/users/count`); }
    /** What the signed-in member may do there. */
    myPermissions(organizationId)       { return this.#client.get(`/organizations/${organizationId}/users/permissions`); }
    /** Adds the person with { email }. */
    add(organizationId, data)           { return this.#client.put(`/organizations/${organizationId}/users`, data); }
    /** Flips the flag named by { type }. */
    toggle(organizationId, userId, data) { return this.#client.post(`/organizations/${organizationId}/users/${userId}/toggle`, data); }
    /** data: { permissions }. */
    setPermissions(organizationId, userId, data) { return this.#client.patch(`/organizations/${organizationId}/users/${userId}/permissions`, data); }
    remove(organizationId, userId)      { return this.#client.del(`/organizations/${organizationId}/users/${userId}`); }
}
