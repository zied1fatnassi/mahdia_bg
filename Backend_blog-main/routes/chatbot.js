/**
 * Mahdia Blue & Green - Chatbot Routes
 */

const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');

// Rate limiting middleware for chatbot
const rateLimit = {};
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 20;

const rateLimitMiddleware = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  if (!rateLimit[ip]) {
    rateLimit[ip] = { count: 1, resetTime: now + RATE_LIMIT_WINDOW };
    return next();
  }

  if (now > rateLimit[ip].resetTime) {
    rateLimit[ip] = { count: 1, resetTime: now + RATE_LIMIT_WINDOW };
    return next();
  }

  rateLimit[ip].count++;

  if (rateLimit[ip].count > MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      message: 'Trop de requêtes. Veuillez patienter avant de réessayer.'
    });
  }

  next();
};

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const ip in rateLimit) {
    if (now > rateLimit[ip].resetTime) {
      delete rateLimit[ip];
    }
  }
}, 5 * 60 * 1000); // Clean every 5 minutes

// Routes
router.post('/', rateLimitMiddleware, chatbotController.chat);
router.get('/info', chatbotController.getInfo);

module.exports = router;
