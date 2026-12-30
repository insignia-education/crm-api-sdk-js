export default class Users {
    #client;
    constructor(client) { this.#client = client; }

    /** username also accepts "me" for the authenticated user. */
    get(username)         { return this.#client.get(`/users/${username}`); }
    edit(username, data)  { return this.#client.patch(`/users/${username}`, data); }
    /** Sellers-and-above only. */
    organizations(username) { return this.#client.get(`/users/${username}/organizations`); }
    /** The user's customer record with the organizations linked to it. */
    customerProfile(username) { return this.#client.get(`/users/${username}/customer-profile`); }

    /** Sellers-and-above: both accounts and what would move, before merging `username` into another ({ into }: its email or username). */
    mergePreview(username, into) { return this.#client.get(`/users/${username}/merge`, { into }); }
    /** Merges `username` into another and deletes it, for good: { into, password, pin? }, the caller's own password and code. */
    merge(username, data)        { return this.#client.post(`/users/${username}/merge`, data); }
    /** Lets the signed-in person enter with this Facebook too: { access_token }, as in auth.facebookLogin. */
    linkFacebook(data)           { return this.#client.post('/users/me/facebook', data); }
    unlinkFacebook()             { return this.#client.delete('/users/me/facebook'); }
}
