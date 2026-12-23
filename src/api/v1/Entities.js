/** An organization's own kinds of record, their fields, relations and records. */
export default class Entities {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                   { return this.#client.get(`/organizations/${organizationId}/entities`); }
    create(organizationId, data)           { return this.#client.put(`/organizations/${organizationId}/entities`, data); }
    edit(organizationId, entityId, data)   { return this.#client.patch(`/organizations/${organizationId}/entities/${entityId}`, data); }
    toggle(organizationId, entityId)       { return this.#client.post(`/organizations/${organizationId}/entities/${entityId}/toggle`); }
    delete(organizationId, entityId)       { return this.#client.del(`/organizations/${organizationId}/entities/${entityId}`); }

    createField(organizationId, entityId, data)        { return this.#client.put(`/organizations/${organizationId}/entities/${entityId}/fields`, data); }
    editField(organizationId, entityId, fieldId, data) { return this.#client.patch(`/organizations/${organizationId}/entities/${entityId}/fields/${fieldId}`, data); }
    deleteField(organizationId, entityId, fieldId)     { return this.#client.del(`/organizations/${organizationId}/entities/${entityId}/fields/${fieldId}`); }

    createRelation(organizationId, entityId, data)           { return this.#client.put(`/organizations/${organizationId}/entities/${entityId}/relations`, data); }
    editRelation(organizationId, entityId, relationId, data) { return this.#client.patch(`/organizations/${organizationId}/entities/${entityId}/relations/${relationId}`, data); }
    deleteRelation(organizationId, entityId, relationId)     { return this.#client.del(`/organizations/${organizationId}/entities/${entityId}/relations/${relationId}`); }

    /** params: { search, page, per_page }. */
    records(organizationId, entityId, params)            { return this.#client.get(`/organizations/${organizationId}/entities/${entityId}/records`, params); }
    record(organizationId, entityId, recordId)           { return this.#client.get(`/organizations/${organizationId}/entities/${entityId}/records/${recordId}`); }
    createRecord(organizationId, entityId, data)         { return this.#client.put(`/organizations/${organizationId}/entities/${entityId}/records`, data); }
    editRecord(organizationId, entityId, recordId, data) { return this.#client.patch(`/organizations/${organizationId}/entities/${entityId}/records/${recordId}`, data); }
    deleteRecord(organizationId, entityId, recordId)     { return this.#client.del(`/organizations/${organizationId}/entities/${entityId}/records/${recordId}`); }
    /** Links the record to { record_ids } through a relation. */
    setLinks(organizationId, entityId, recordId, relationId, data) {
        return this.#client.put(`/organizations/${organizationId}/entities/${entityId}/records/${recordId}/relations/${relationId}`, data);
    }
}
