/** The WhatsApp numbers an organization has connected, and their message templates. */
export default class Whatsapp {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, params)           { return this.#client.get(`/organizations/${organizationId}/whatsapp`, params); }
    create(organizationId, data)           { return this.#client.put(`/organizations/${organizationId}/whatsapp`, data); }
    edit(organizationId, whatsappId, data) { return this.#client.patch(`/organizations/${organizationId}/whatsapp/${whatsappId}`, data); }
    setWebhook(organizationId, whatsappId, data) { return this.#client.post(`/organizations/${organizationId}/whatsapp/${whatsappId}/webhook`, data); }
    /** Connects with the answer of Meta's sign-in. */
    connect(organizationId, data)          { return this.#client.post(`/organizations/${organizationId}/whatsapp/connect`, data); }
    /** The WhatsApp accounts Meta's sign-in gives access to. */
    accounts(organizationId, data)         { return this.#client.post(`/organizations/${organizationId}/whatsapp/accounts`, data); }
    connectAccounts(organizationId, data)  { return this.#client.post(`/organizations/${organizationId}/whatsapp/accounts/connect`, data); }

    templates(organizationId, whatsappId)                        { return this.#client.get(`/organizations/${organizationId}/whatsapp/${whatsappId}/templates`); }
    createTemplate(organizationId, whatsappId, data)             { return this.#client.put(`/organizations/${organizationId}/whatsapp/${whatsappId}/templates`, data); }
    editTemplate(organizationId, whatsappId, templateId, data)   { return this.#client.post(`/organizations/${organizationId}/whatsapp/${whatsappId}/templates/${templateId}`, data); }
    deleteTemplate(organizationId, whatsappId, name)             { return this.#client.del(`/organizations/${organizationId}/whatsapp/${whatsappId}/templates/${encodeURIComponent(name)}`); }
    /** form: a FormData with the sample `file` of a media header. */
    uploadTemplateSample(organizationId, whatsappId, form)       { return this.#client.upload(`/organizations/${organizationId}/whatsapp/${whatsappId}/template-samples`, form); }
    /** The templates that can be sent from the number. */
    sendableTemplates(organizationId, whatsappId, params)        { return this.#client.get(`/organizations/${organizationId}/whatsapps/${whatsappId}/templates`, params); }
    sendTemplate(organizationId, whatsappId, data)               { return this.#client.post(`/organizations/${organizationId}/whatsapps/${whatsappId}/templates/send`, data); }
}
