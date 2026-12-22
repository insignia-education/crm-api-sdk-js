/** The questions an organization asks about its contacts. */
export default class ExtraFields {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                  { return this.#client.get(`/organizations/${organizationId}/extra-fields`); }
    create(organizationId, data)          { return this.#client.put(`/organizations/${organizationId}/extra-fields`, data); }
    edit(organizationId, fieldId, data)   { return this.#client.patch(`/organizations/${organizationId}/extra-fields/${fieldId}`, data); }
    toggle(organizationId, fieldId, data) { return this.#client.post(`/organizations/${organizationId}/extra-fields/${fieldId}/toggle`, data); }
    delete(organizationId, fieldId)       { return this.#client.del(`/organizations/${organizationId}/extra-fields/${fieldId}`); }
}
