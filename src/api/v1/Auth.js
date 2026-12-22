export default class Auth {
    #client;
    constructor(client) { this.#client = client; }

    /** Whether `email` belongs to an existing user (should log in) or not (should register). */
    loginOrRegister(email) { return this.#client.get(`/auth/login-register-check`, { email }); }
    register(data)         { return this.#client.put('/auth/register', data); }
    /** May resolve to { two_factor_required: true } — then call twoFactor({ pin }). */
    login(data)             { return this.#client.post('/auth/login', data); }
    googleLogin(data)       { return this.#client.post('/auth/google', data); }
    /** Second login step when two_factor_required: exchange { pin } for a real session. */
    twoFactor(data)          { return this.#client.post('/auth/2fa', data); }
    refresh()               { return this.#client.post('/auth/refresh'); }
    logout()                { return this.#client.post('/auth/logout'); }
    user()                  { return this.#client.get('/auth/user'); }
    /** Emails a code to the signed-in user. Resolves to { already_verified }, true when none was needed. */
    requestEmailCode()      { return this.#client.post('/auth/email/code'); }
    /** Confirms the signed-in user's email with { code }. The session cookie is replaced. */
    confirmEmailCode(data)  { return this.#client.post('/auth/email/code/confirm', data); }
    /** Like googleLogin, with { access_token } from Facebook. */
    facebookLogin(data)     { return this.#client.post('/auth/facebook', data); }
    /** Emails a password reset link to { email }, if it belongs to a user. */
    forgotPassword(data)    { return this.#client.put('/auth/forgot-password', data); }
    /** Sets a new password with { token, password, password_confirmation }. */
    resetPassword(data)     { return this.#client.post('/auth/reset-password', data); }
    /** First step of a passkey login: the options for the browser's credential request. */
    webauthnLoginOptions()  { return this.#client.put('/auth/webauthn/login/options'); }
    webauthnLogin(data)     { return this.#client.post('/auth/webauthn/login', data); }

    /** Whether an invited customer ({ organization_id, customer_id, code }) has to register or sign in. */
    registerCustomerCheck(params) { return this.#client.get('/auth/register-customer/check', params); }
    registerCustomer(data)        { return this.#client.put('/auth/register-customer', data); }
    /**
     * May resolve to { two_factor_required: true }, like login. So may registerCustomerGoogle.
     * registerCustomer and registerCustomerGoogle may also answer with a { connect } request: see connectCustomer.
     */
    loginCustomer(data)           { return this.#client.put('/auth/register-customer/login', data); }
    registerCustomerGoogle(data)  { return this.#client.put('/auth/register-customer/google', data); }
    /**
     * Connects the signed-in account to the contact of an invitation, { organization_id, customer_id, code }.
     * Resolves to { status: 'connected' }, or to a pending { id, code, channel, handle, organization_name,
     * expires_at } whose code has to be sent from that chat.
     */
    connectCustomer(data)            { return this.#client.post('/auth/register-customer/connect', data); }
    /** Where that request stands: { status: 'pending' | 'connected' | 'closed' | 'expired', ... }. */
    connectCustomerStatus(requestId) { return this.#client.get(`/auth/register-customer/connect/${requestId}`); }
}
