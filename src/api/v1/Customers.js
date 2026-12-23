/** A customer's record and answers to extra fields, outside any one organization's path. */
export default class Customers {
    #client;
    constructor(client) { this.#client = client; }

    get(customerId)          { return this.#client.get(`/customers/${customerId}`); }
    edit(customerId, data)   { return this.#client.patch(`/customers/${customerId}`, data); }
    extraFields(customerId)  { return this.#client.get(`/customers/${customerId}/extra-fields`); }
    /** Saves the answer { value, file_id } to one field. */
    setExtraField(customerId, fieldId, data)        { return this.#client.put(`/customers/${customerId}/extra-fields/${fieldId}`, data); }
    deleteExtraField(customerId, fieldId, answerId) { return this.#client.del(`/customers/${customerId}/extra-fields/${fieldId}/${answerId}`); }
}
