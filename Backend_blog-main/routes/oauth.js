const express = require('express');
const router = express.Router();
const passport = require('../config/passport');
const jwt = require('jsonwebtoken');
const { protect } = require('../middleware/auth');
const twoFactorController = require('../controllers/twoFactorController');

// Google OAuth routes
router.get('/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false
  })
);

router.get('/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/auth?error=google_auth_failed`
  }),
  (req, res) => {
    try {
      // Generate JWT token
      const token = jwt.sign(
        {
          id: req.user._id,
          email: req.user.email,
          role: req.user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      // Check if user has 2FA enabled
      if (req.user.twoFactorEnabled) {
        // Redirect to 2FA verification page
        return res.redirect(`${process.env.FRONTEND_URL}/auth/2fa?email=${encodeURIComponent(req.user.email)}&temp=true`);
      }

      // Redirect to frontend with token
      res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
    } catch (error) {
      console.error('Google callback error:', error);
      res.redirect(`${process.env.FRONTEND_URL}/auth?error=token_generation_failed`);
    }
  }
);

// Microsoft OAuth routes
router.get('/microsoft',
  passport.authenticate('microsoft', {
    scope: ['user.read'],
    session: false
  })
);

router.get('/microsoft/callback',
  passport.authenticate('microsoft', {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/auth?error=microsoft_auth_failed`
  }),
  (req, res) => {
    try {
      // Generate JWT token
      const token = jwt.sign(
        {
          id: req.user._id,
          email: req.user.email,
          role: req.user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      // Check if user has 2FA enabled
      if (req.user.twoFactorEnabled) {
        // Redirect to 2FA verification page
        return res.redirect(`${process.env.FRONTEND_URL}/auth/2fa?email=${encodeURIComponent(req.user.email)}&temp=true`);
      }

      // Redirect to frontend with token
      res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
    } catch (error) {
      console.error('Microsoft callback error:', error);
      res.redirect(`${process.env.FRONTEND_URL}/auth?error=token_generation_failed`);
    }
  }
);

// 2FA routes
router.post('/2fa/enable', protect, twoFactorController.enable2FA);
router.post('/2fa/verify-setup', protect, twoFactorController.verifySetup);
router.post('/2fa/disable', protect, twoFactorController.disable2FA);
router.post('/2fa/verify', twoFactorController.verify2FA);
router.post('/2fa/backup-codes', protect, twoFactorController.generateBackupCodes);
router.post('/2fa/use-backup-code', twoFactorController.useBackupCode);

module.exports = router;
