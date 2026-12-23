/** An organization's leads, and the channels whose incoming messages create them. */
export default class Leads {
    #client;
    constructor(client) { this.#client = client; }

    /**
     * A page of leads, newest first. params: { pipeline_id, stage_id, status, user_id (0: without owner), customer_id, company_id,
     * created_from, created_to, closed_from, closed_to, tag_id, source, overdue, search, min_score, hot (1: at or above
     * the pipeline's hot_score), sort: 'created' | 'activity' | 'score', page, per_page }.
     */
    list(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/leads`, params); }
    /**
     * A pipeline's board: { pipeline_id, stages: [{ stage, count, totals: [{ currency_id, currency, amount }], leads }] },
     * each stage with its first leads by last activity. params: list's filters except stage_id, sort, page and per_page.
     * Open leads unless a status is named; the default pipeline unless one is.
     */
    board(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/leads/board`, params); }
    /**
     * data: { lead_ids, action: 'owner' | 'move' | 'tag' | 'lost', user_id (null: no owner), stage_id, pipeline_id,
     * tag_id, lost_reason_id }, at most 200 leads. Resolves to { done: [id], failed: [{ id, error }] }.
     */
    bulk(organizationId, data)           { return this.#client.post(`/organizations/${organizationId}/leads/bulk`, data); }
    /** The lead with its history, the chat to link to and score_entries, what its score is made of. */
    get(organizationId, leadId)          { return this.#client.get(`/organizations/${organizationId}/leads/${leadId}`); }
    /** data: { customer_id, title, pipeline_id, stage_id, user_id, conversation_id, amount, currency_id, company_id, expected_close_on (Y-m-d) }. */
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/leads`, data); }
    /** data: { title, user_id, conversation_id, amount, currency_id, company_id, expected_close_on (null clears it) }. Stage and status have their own methods. */
    edit(organizationId, leadId, data)   { return this.#client.patch(`/organizations/${organizationId}/leads/${leadId}`, data); }
    delete(organizationId, leadId)       { return this.#client.del(`/organizations/${organizationId}/leads/${leadId}`); }

    /** data: { stage_id, pipeline_id }; pipeline_id when the stage is in another pipeline. */
    move(organizationId, leadId, data)   { return this.#client.post(`/organizations/${organizationId}/leads/${leadId}/move`, data); }
    won(organizationId, leadId)          { return this.#client.post(`/organizations/${organizationId}/leads/${leadId}/won`); }
    /** data: { lost_reason_id }. */
    lost(organizationId, leadId, data)   { return this.#client.post(`/organizations/${organizationId}/leads/${leadId}/lost`, data); }
    reopen(organizationId, leadId)       { return this.#client.post(`/organizations/${organizationId}/leads/${leadId}/reopen`); }
    /** The lead's history, newest first: { data, next_cursor }. params: { cursor, per_page }. */
    timeline(organizationId, leadId, params) { return this.#client.get(`/organizations/${organizationId}/leads/${leadId}/timeline`, params); }

    /** The fields of leads with this lead's answers, keyed by field id. */
    extraFields(organizationId, leadId)  { return this.#client.get(`/organizations/${organizationId}/leads/${leadId}/extra-fields`); }
    /** data: { value, file_id }; value is an option id for a select and a list of them for a multiselect. */
    setExtraField(organizationId, leadId, fieldId, data) { return this.#client.put(`/organizations/${organizationId}/leads/${leadId}/extra-fields/${fieldId}`, data); }
    deleteExtraField(organizationId, leadId, fieldId, valueId) { return this.#client.del(`/organizations/${organizationId}/leads/${leadId}/extra-fields/${fieldId}/${valueId}`); }
    /** Both resolve to the lead's tag ids. */
    addTag(organizationId, leadId, tagId)    { return this.#client.put(`/organizations/${organizationId}/leads/${leadId}/tags/${tagId}`); }
    removeTag(organizationId, leadId, tagId) { return this.#client.del(`/organizations/${organizationId}/leads/${leadId}/tags/${tagId}`); }

    /** Which channels create leads from incoming messages: { whatsapp, instagram, facebook, telegram }. */
    channels(organizationId)             { return this.#client.get(`/organizations/${organizationId}/lead-channels`); }
    /** data: { channel: boolean }; channels not named stay as they are. */
    setChannels(organizationId, data)    { return this.#client.patch(`/organizations/${organizationId}/lead-channels`, data); }
}
