/** The quizzes a posting asks its candidates to take. */
export default class JobQuizzes {
    #client;
    constructor(client) { this.#client = client; }

    list(jobId) { return this.#client.get(`/jobs/${jobId}/quizzes`); }
    get(jobId, quizId) { return this.#client.get(`/jobs/${jobId}/quizzes/${quizId}`); }
    /** Starts the attempt, or resumes the one in progress. */
    start(jobId, quizId) { return this.#client.post(`/jobs/${jobId}/quizzes/${quizId}/start`); }
    reportFocusLost(jobId, quizId) { return this.#client.post(`/jobs/${jobId}/quizzes/${quizId}/focus-lost`); }
    uploadFile(jobId, quizId, formData) { return this.#client.upload(`/jobs/${jobId}/quizzes/${quizId}/files`, formData); }
    /** data: { answers }. */
    submit(jobId, quizId, data) { return this.#client.post(`/jobs/${jobId}/quizzes/${quizId}/submit`, data); }
}
