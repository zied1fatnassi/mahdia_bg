import api from './api';

export const postsService = {
  // Get all published posts
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/posts${query ? `?${query}` : ''}`);
  },

  // Get single post by ID or slug
  getByIdOrSlug: async (idOrSlug) => {
    return api.get(`/posts/${idOrSlug}`);
  },

  // Get post comments
  getComments: async (postId) => {
    return api.get(`/posts/${postId}/comments`);
  },

  // Get current user's posts (requires auth)
  getMyPosts: async () => {
    return api.get('/posts/user/my-posts');
  },

  // Create article post (requires auth)
  createArticle: async (postData) => {
    return api.post('/posts/article', postData);
  },

  // Create event post (requires auth)
  createEvent: async (postData) => {
    return api.post('/posts/event', postData);
  },

  // Update post (owner only)
  update: async (id, postData) => {
    return api.put(`/posts/${id}`, postData);
  },

  // Delete post (owner only)
  delete: async (id) => {
    return api.delete(`/posts/${id}`);
  },

  // Add comment to post (requires auth)
  addComment: async (postId, commentData) => {
    return api.post(`/posts/${postId}/comments`, commentData);
  },

  // Register for event post (requires auth)
  registerForEvent: async (postId) => {
    return api.post(`/posts/${postId}/register`, {});
  },

  // Unregister from event post (requires auth)
  unregisterFromEvent: async (postId) => {
    return api.delete(`/posts/${postId}/register`);
  },
};

export default postsService;
