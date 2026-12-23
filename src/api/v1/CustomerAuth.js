/** Sign-in for customers with an emailed link. */
export default class CustomerAuth {
    #client;
    constructor(client) { this.#client = client; }

    /** Emails a sign-in link to { email }. { organization_id, code } come from an invitation. */
    requestLoginLink(data) { return this.#client.put('/customer-auth/login-link', data); }
    /** Signs in with the { token } of the link. May resolve to { two_factor_required: true }. */
    consumeLoginLink(data) { return this.#client.post('/customer-auth/login-link/consume', data); }
    /** Undoes a connection of a chat to an account with the { token } of its undo link. Needs no session. */
    undoConnect(data)      { return this.#client.post('/customer-auth/connect/undo', data); }
}
