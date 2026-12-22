/** The signed-in person's own profile: experience, studies, languages, skills, volunteering and hobbies. */
export default class Profile {
    #client;
    constructor(client) { this.#client = client; }

    workExperiences() { return this.#client.get(`/me/profile/work-experiences`); }
    createWorkExperience(data) { return this.#client.put(`/me/profile/work-experiences`, data); }
    editWorkExperience(id, data) { return this.#client.patch(`/me/profile/work-experiences/${id}`, data); }
    deleteWorkExperience(id) { return this.#client.del(`/me/profile/work-experiences/${id}`); }
    studies() { return this.#client.get(`/me/profile/studies`); }
    createStudy(data) { return this.#client.put(`/me/profile/studies`, data); }
    editStudy(id, data) { return this.#client.patch(`/me/profile/studies/${id}`, data); }
    deleteStudy(id) { return this.#client.del(`/me/profile/studies/${id}`); }
    languages() { return this.#client.get(`/me/profile/languages`); }
    setLanguage(data) { return this.#client.put(`/me/profile/languages`, data); }
    deleteLanguage(languageId) { return this.#client.del(`/me/profile/languages/${languageId}`); }
    skills() { return this.#client.get(`/me/profile/skills`); }
    setSkill(data) { return this.#client.put(`/me/profile/skills`, data); }
    deleteSkill(skillId) { return this.#client.del(`/me/profile/skills/${skillId}`); }
    voluntaryActivities() { return this.#client.get(`/me/profile/voluntary-activities`); }
    createVoluntaryActivity(data) { return this.#client.put(`/me/profile/voluntary-activities`, data); }
    editVoluntaryActivity(id, data) { return this.#client.patch(`/me/profile/voluntary-activities/${id}`, data); }
    deleteVoluntaryActivity(id) { return this.#client.del(`/me/profile/voluntary-activities/${id}`); }
    hobbies() { return this.#client.get(`/me/profile/hobbies`); }
    createHobby(data) { return this.#client.put(`/me/profile/hobbies`, data); }
    editHobby(id, data) { return this.#client.patch(`/me/profile/hobbies/${id}`, data); }
    deleteHobby(id) { return this.#client.del(`/me/profile/hobbies/${id}`); }
}
