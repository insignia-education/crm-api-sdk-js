/** The YouTube channels an organization has connected. */
export default class Youtube {
    #client;
    constructor(client) { this.#client = client; }

    channels(organizationId)                       { return this.#client.get(`/organizations/${organizationId}/youtube/channels`); }
    /** Starts Google's sign-in to connect a channel. */
    connect(organizationId)                        { return this.#client.post(`/organizations/${organizationId}/youtube/connect`); }
    deleteChannel(organizationId, channelId)       { return this.#client.del(`/organizations/${organizationId}/youtube/channels/${channelId}`); }
    channelStats(organizationId, channelId, params) { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/stats`, params); }

    /** params: { page_token }, here and for playlists. */
    videos(organizationId, channelId, params)              { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/videos`, params); }
    video(organizationId, channelId, videoId)              { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/videos/${videoId}`); }
    editVideo(organizationId, channelId, videoId, data)    { return this.#client.patch(`/organizations/${organizationId}/youtube/channels/${channelId}/videos/${videoId}`, data); }
    deleteVideo(organizationId, channelId, videoId)        { return this.#client.del(`/organizations/${organizationId}/youtube/channels/${channelId}/videos/${videoId}`); }
    videoStats(organizationId, channelId, videoId, params) { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/videos/${videoId}/stats`, params); }

    playlists(organizationId, channelId, params)                  { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists`, params); }
    createPlaylist(organizationId, channelId, data)               { return this.#client.post(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists`, data); }
    editPlaylist(organizationId, channelId, playlistId, data)     { return this.#client.patch(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists/${playlistId}`, data); }
    deletePlaylist(organizationId, channelId, playlistId)         { return this.#client.del(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists/${playlistId}`); }
    playlistItems(organizationId, channelId, playlistId)          { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists/${playlistId}/items`); }
    addPlaylistItem(organizationId, channelId, playlistId, data)  { return this.#client.post(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists/${playlistId}/items`, data); }
    deletePlaylistItem(organizationId, channelId, playlistId, itemId) { return this.#client.del(`/organizations/${organizationId}/youtube/channels/${channelId}/playlists/${playlistId}/items/${itemId}`); }

    /** params: { video_id, moderation }. */
    comments(organizationId, channelId, params)               { return this.#client.get(`/organizations/${organizationId}/youtube/channels/${channelId}/comments`, params); }
    createComment(organizationId, channelId, data)            { return this.#client.post(`/organizations/${organizationId}/youtube/channels/${channelId}/comments`, data); }
    replyToComment(organizationId, channelId, commentId, data) { return this.#client.post(`/organizations/${organizationId}/youtube/channels/${channelId}/comments/${commentId}/replies`, data); }
    moderateComment(organizationId, channelId, commentId, data) { return this.#client.post(`/organizations/${organizationId}/youtube/channels/${channelId}/comments/${commentId}/moderation`, data); }
    deleteComment(organizationId, channelId, commentId)       { return this.#client.del(`/organizations/${organizationId}/youtube/channels/${channelId}/comments/${commentId}`); }
}
