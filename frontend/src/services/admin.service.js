import api from './api';

export const adminService = {
  // Get admin dashboard data
  getDashboard: async () => {
    return api.get('/admin/dashboard');
  },

  // === User Management (Superadmin only) ===
  
  // Get all users
  getAllUsers: async () => {
    return api.get('/admin/users');
  },

  // Get single user by ID
  getUserById: async (id) => {
    return api.get(`/admin/users/${id}`);
  },

  // Update user role
  updateUserRole: async (id, role) => {
    return api.put(`/admin/users/${id}/role`, { role });
  },

  // Delete user
  deleteUser: async (id) => {
    return api.delete(`/admin/users/${id}`);
  },

  // === Content Moderation (Moderator) ===
  
  // Get all posts (including drafts)
  getAllPosts: async () => {
    return api.get('/admin/posts');
  },

  // Approve or reject post
  approvePost: async (id, approved) => {
    return api.put(`/admin/posts/${id}/approve`, { approved });
  },

  // Delete any post
  deletePost: async (id) => {
    return api.delete(`/admin/posts/${id}`);
  },

  // === Questionnaire Analysis (Analyst) ===
  
  // Get all questionnaire responses
  getAllResponses: async () => {
    return api.get('/admin/responses');
  },
};

export default adminService;
