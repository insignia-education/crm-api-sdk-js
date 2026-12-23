/** The businesses an organization's contacts work for. */
export default class Companies {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, companyId) { return `/organizations/${organizationId}/companies/${companyId}`; }

    /** A page of companies by name. params: { search, user_id (0: without owner), tag_id, customer_id, page, per_page }. */
    list(organizationId, params)           { return this.#client.get(`/organizations/${organizationId}/companies`, params); }
    /** The company with its contacts, leads and the ids of others with the same name. */
    get(organizationId, companyId)         { return this.#client.get(this.#path(organizationId, companyId)); }
    /** data: { name, phone, email, website, address, user_id }. */
    create(organizationId, data)           { return this.#client.put(`/organizations/${organizationId}/companies`, data); }
    edit(organizationId, companyId, data)  { return this.#client.patch(this.#path(organizationId, companyId), data); }
    delete(organizationId, companyId)      { return this.#client.del(this.#path(organizationId, companyId)); }

    /** Puts a contact in the company or changes their place in it. data: { position, is_main }. */
    setCustomer(organizationId, companyId, customerId, data) { return this.#client.put(`${this.#path(organizationId, companyId)}/customers/${customerId}`, data); }
    removeCustomer(organizationId, companyId, customerId)    { return this.#client.del(`${this.#path(organizationId, companyId)}/customers/${customerId}`); }

    /** The fields of companies with this company's answers, keyed by field id. */
    extraFields(organizationId, companyId) { return this.#client.get(`${this.#path(organizationId, companyId)}/extra-fields`); }
    /** data: { value, file_id }; value is an option id for a select and a list of them for a multiselect. */
    setExtraField(organizationId, companyId, fieldId, data) { return this.#client.put(`${this.#path(organizationId, companyId)}/extra-fields/${fieldId}`, data); }
    deleteExtraField(organizationId, companyId, fieldId, valueId) { return this.#client.del(`${this.#path(organizationId, companyId)}/extra-fields/${fieldId}/${valueId}`); }
    /** Both resolve to the company's tag ids. */
    addTag(organizationId, companyId, tagId)    { return this.#client.put(`${this.#path(organizationId, companyId)}/tags/${tagId}`); }
    removeTag(organizationId, companyId, tagId) { return this.#client.del(`${this.#path(organizationId, companyId)}/tags/${tagId}`); }

    /** A page of groups of companies that look alike: { data: [{ type, value, companies }] }. params: { page, per_page }. */
    duplicates(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/companies/duplicates`, params); }
    /** data: { from_company_id, into_company_id }. */
    merge(organizationId, data)            { return this.#client.post(`/organizations/${organizationId}/companies/merge`, data); }
    /** The merges that can still be undone. */
    merges(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/companies/merges`); }
    undoMerge(organizationId, mergeId)     { return this.#client.post(`/organizations/${organizationId}/companies/merges/${mergeId}/undo`); }
}
