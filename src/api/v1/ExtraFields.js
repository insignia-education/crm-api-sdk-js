/** The questions an organization asks about its contacts. */
export default class ExtraFields {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { applies_to: 'customer' (default) | 'lead' | 'company' | 'all' }. */
    list(organizationId, params)          { return this.#client.get(`/organizations/${organizationId}/extra-fields`, params); }
    /** data may name applies_to, and for select and multiselect types options: [{ id, label }]. */
    create(organizationId, data)          { return this.#client.put(`/organizations/${organizationId}/extra-fields`, data); }
    edit(organizationId, fieldId, data)   { return this.#client.patch(`/organizations/${organizationId}/extra-fields/${fieldId}`, data); }
    toggle(organizationId, fieldId, data) { return this.#client.post(`/organizations/${organizationId}/extra-fields/${fieldId}/toggle`, data); }
    delete(organizationId, fieldId)       { return this.#client.del(`/organizations/${organizationId}/extra-fields/${fieldId}`); }
}
