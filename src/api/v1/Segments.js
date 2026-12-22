/**
 * Saved filters of an organization's contacts. rules: { match: 'all' | 'any', conditions: [condition or group] }, a
 * group having the same shape with conditions only; a condition is { field, operator, ... }. Each segment is
 * { id, name, rules, broken, created_by, created_at, updated_at }; a broken one uses something that no longer exists.
 */
export default class Segments {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)              { return this.#client.get(`/organizations/${organizationId}/segments`); }
    get(organizationId, segmentId)    { return this.#client.get(`/organizations/${organizationId}/segments/${segmentId}`); }
    /** data: { name, rules }. */
    create(organizationId, data)      { return this.#client.put(`/organizations/${organizationId}/segments`, data); }
    /** data: { name, rules }; what is left out stays. */
    edit(organizationId, segmentId, data) { return this.#client.patch(`/organizations/${organizationId}/segments/${segmentId}`, data); }
    delete(organizationId, segmentId) { return this.#client.del(`/organizations/${organizationId}/segments/${segmentId}`); }
    /** How many contacts match now: { count }. data: { rules } or { segment_id }. */
    count(organizationId, data)       { return this.#client.post(`/organizations/${organizationId}/segments/count`, data); }
}
