/**
 * The rules that give points to leads. Each is { id, name, event, conditions, points, max_times, enabled, broken }.
 * event: 'message_received' ({ contains }), 'quick_reply' ({ within_minutes }), 'booking_made', 'order_placed',
 * 'stage_reached' ({ stage_id }), 'tag_added' ({ tag_id }) or 'no_reply' ({ days }), with its conditions in brackets.
 */
export default class ScoreRules {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/score-rules`); }
    /** data: { name, event, conditions, points, max_times (null: no limit), enabled }. */
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/score-rules`, data); }
    edit(organizationId, ruleId, data)   { return this.#client.patch(`/organizations/${organizationId}/score-rules/${ruleId}`, data); }
    delete(organizationId, ruleId)       { return this.#client.del(`/organizations/${organizationId}/score-rules/${ruleId}`); }
}
