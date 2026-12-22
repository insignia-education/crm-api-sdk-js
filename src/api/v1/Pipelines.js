/** An organization's sales pipelines and their stages. */
export default class Pipelines {
    #client;
    constructor(client) { this.#client = client; }

    /** Each pipeline with its stages, in order. */
    list(organizationId)                     { return this.#client.get(`/organizations/${organizationId}/pipelines`); }
    /** data: { name, stages: [{ name, color, max_days }] }. Without stages the API's usual ones are used. */
    create(organizationId, data)             { return this.#client.put(`/organizations/${organizationId}/pipelines`, data); }
    /** data: { name, position, is_default, hot_score (the score at which its leads are hot; null: off) }. */
    edit(organizationId, pipelineId, data)   { return this.#client.patch(`/organizations/${organizationId}/pipelines/${pipelineId}`, data); }
    delete(organizationId, pipelineId)       { return this.#client.del(`/organizations/${organizationId}/pipelines/${pipelineId}`); }

    /** data: { name, color, max_days, position }. */
    createStage(organizationId, pipelineId, data)        { return this.#client.put(`/organizations/${organizationId}/pipelines/${pipelineId}/stages`, data); }
    editStage(organizationId, pipelineId, stageId, data) { return this.#client.patch(`/organizations/${organizationId}/pipelines/${pipelineId}/stages/${stageId}`, data); }
    deleteStage(organizationId, pipelineId, stageId)     { return this.#client.del(`/organizations/${organizationId}/pipelines/${pipelineId}/stages/${stageId}`); }
}
