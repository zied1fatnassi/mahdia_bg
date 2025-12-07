const express = require('express');
const router = express.Router();
const { 
  register, 
  login, 
  logout, 
  getMe, 
  completeQuestionnaire 
} = require('../controllers/authController');
const { protect, protectTemp } = require('../middleware/auth');

// ============================================
// PUBLIC ROUTES - Visitor access
// ============================================
router.post('/register', register);    // Visitor: Register -> Get tempToken + questionnaire
router.post('/login', login);          // Visitor: Login -> Get token (or questionnaire if not completed)

// ============================================
// TEMP TOKEN ROUTES - Completing registration
// Requires: Temp token (1 hour validity)
// ============================================
router.post('/complete-questionnaire', protectTemp, completeQuestionnaire);  // Submit answers -> Get full token

// ============================================
// PROTECTED ROUTES - User (authenticated) access
// Requires: Full token (questionnaireCompleted = true)
// ============================================
router.get('/logout', logout);         // User: Logout
router.get('/me', protect, getMe);     // User: Get current user profile

module.exports = router;
