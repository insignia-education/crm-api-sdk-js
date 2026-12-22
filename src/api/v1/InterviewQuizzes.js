/** An organization's bank of interview quizzes. */
export default class InterviewQuizzes {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId) { return this.#client.get(`/organizations/${organizationId}/interview-quizzes`); }
    create(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/interview-quizzes`, data); }
    edit(organizationId, quizId, data) { return this.#client.patch(`/organizations/${organizationId}/interview-quizzes/${quizId}`, data); }
    delete(organizationId, quizId) { return this.#client.del(`/organizations/${organizationId}/interview-quizzes/${quizId}`); }
}
