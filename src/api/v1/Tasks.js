/** What an organization's members have to do, and the types of those tasks. */
export default class Tasks {
    #client;
    constructor(client) { this.#client = client; }

    /**
     * A page of tasks. params: { user_id (0: unassigned), state: 'open' | 'overdue' | 'done', type_id, due_from, due_to,
     * customer_id, lead_id, company_id, page, per_page }.
     */
    list(organizationId, params)       { return this.#client.get(`/organizations/${organizationId}/tasks`, params); }
    get(organizationId, taskId)        { return this.#client.get(`/organizations/${organizationId}/tasks/${taskId}`); }
    /**
     * data: { title, due_at, all_day, type_id, description, user_id, customer_id, lead_id, company_id }. A due_at
     * without offset is in the organization's time zone.
     */
    create(organizationId, data)       { return this.#client.put(`/organizations/${organizationId}/tasks`, data); }
    edit(organizationId, taskId, data) { return this.#client.patch(`/organizations/${organizationId}/tasks/${taskId}`, data); }
    delete(organizationId, taskId)     { return this.#client.del(`/organizations/${organizationId}/tasks/${taskId}`); }
    /** data: { result }. */
    complete(organizationId, taskId, data) { return this.#client.post(`/organizations/${organizationId}/tasks/${taskId}/complete`, data); }
    reopen(organizationId, taskId)     { return this.#client.post(`/organizations/${organizationId}/tasks/${taskId}/reopen`); }

    types(organizationId)                  { return this.#client.get(`/organizations/${organizationId}/task-types`); }
    /** data: { name }. */
    createType(organizationId, data)       { return this.#client.put(`/organizations/${organizationId}/task-types`, data); }
    /** data: { name, position }. */
    editType(organizationId, typeId, data) { return this.#client.patch(`/organizations/${organizationId}/task-types/${typeId}`, data); }
    deleteType(organizationId, typeId)     { return this.#client.del(`/organizations/${organizationId}/task-types/${typeId}`); }
}
