/** The file manager. */
export default class Files {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { organization_id, directory, page, per_page }. */
    list(params)             { return this.#client.get('/files', params); }
    /** A FormData with file, organization_id, folder and the other upload fields. */
    upload(formData)         { return this.#client.upload('/files/upload', formData); }
    /** data: { organization_id, directory }. */
    createDirectory(data)    { return this.#client.put('/files/directory', data); }
    get(fileId)              { return this.#client.get(`/files/${fileId}`); }
    update(fileId, data)     { return this.#client.patch(`/files/${fileId}`, data); }
    /** fromStorage also removes the stored file, not only its record. */
    delete(fileId, fromStorage = false) { return this.#client.del(`/files/${fileId}${fromStorage ? '?s3=1' : ''}`); }
    organizationList(organizationId, params)   { return this.#client.get(`/organizations/${organizationId}/files`, params); }
    organizationDelete(organizationId, fileId) { return this.#client.del(`/organizations/${organizationId}/files/${fileId}`); }
}
