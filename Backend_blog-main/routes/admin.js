const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  getAllPosts,
  approvePost,
  deletePost,
  getAllResponses
} = require('../controllers/adminController');
const { protect, isAdmin, isSuperAdmin, isModerator, isAnalyst } = require('../middleware/auth');

/**
 * ADMIN PANEL ROUTES
 * 
 * Roles:
 *   - superadmin: Full system access (can do everything)
 *   - analyst: Creates/manages questionnaires, views responses
 *   - moderator: Reviews/supervises content (articles & events)
 * 
 * All routes require:
 *   1. `protect` middleware - Full token (completed questionnaire)
 *   2. Role-specific middleware
 */

// All admin routes require authentication
router.use(protect);

// ============================================
// SUPERADMIN ROUTES - Full access
// ============================================
router.get('/dashboard', isAdmin, getDashboard);              // Any admin: View dashboard

// User management - Superadmin only
router.get('/users', isSuperAdmin, getAllUsers);              // Superadmin: GET all users
router.get('/users/:id', isSuperAdmin, getUserById);          // Superadmin: GET single user
router.put('/users/:id/role', isSuperAdmin, updateUserRole);  // Superadmin: Change user role
router.delete('/users/:id', isSuperAdmin, deleteUser);        // Superadmin: Delete user

// ============================================
// MODERATOR ROUTES - Content supervision
// ============================================
router.get('/posts', isModerator, getAllPosts);               // Moderator: GET all posts (including drafts)
router.put('/posts/:id/approve', isModerator, approvePost);   // Moderator: Approve/reject posts
router.delete('/posts/:id', isModerator, deletePost);         // Moderator: Delete any post

// ============================================
// ANALYST ROUTES - Questionnaire management
// ============================================
router.get('/responses', isAnalyst, getAllResponses);         // Analyst: View questionnaire responses

module.exports = router;
