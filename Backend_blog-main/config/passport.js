const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const MicrosoftStrategy = require('passport-microsoft').Strategy;
const User = require('../models/User');

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Google OAuth Strategy
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/google/callback',
        scope: ['profile', 'email']
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // Check if user already exists with this Google ID
          let user = await User.findOne({ googleId: profile.id });

          if (user) {
            // Ensure OAuth users have questionnaireCompleted set
            if (!user.questionnaireCompleted) {
              user.questionnaireCompleted = true;
              await user.save();
            }
            return done(null, user);
          }

          // Check if user exists with same email (link accounts)
          const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
          if (email) {
            user = await User.findOne({ email });
            if (user) {
              // Link Google account to existing user
              user.googleId = profile.id;
              user.authProvider = 'google';
              user.questionnaireCompleted = true; // OAuth users skip questionnaire
              await user.save();
              return done(null, user);
            }
          }

          // Create new user
          const newUser = new User({
            email: email,
            username: profile.displayName || email?.split('@')[0],
            googleId: profile.id,
            authProvider: 'google',
            isVerified: true, // Google emails are already verified
            questionnaireCompleted: true, // OAuth users skip the questionnaire
            role: 'user'
          });

          await newUser.save();
          done(null, newUser);
        } catch (error) {
          console.error('Google OAuth error:', error);
          done(error, null);
        }
      }
    )
  );
}

// Microsoft OAuth Strategy
if (process.env.MICROSOFT_CLIENT_ID && process.env.MICROSOFT_CLIENT_SECRET) {
  passport.use(
    new MicrosoftStrategy(
      {
        clientID: process.env.MICROSOFT_CLIENT_ID,
        clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
        callbackURL: process.env.MICROSOFT_CALLBACK_URL || '/api/auth/microsoft/callback',
        scope: ['user.read']
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // Check if user already exists with this Microsoft ID
          let user = await User.findOne({ microsoftId: profile.id });

          if (user) {
            // Ensure OAuth users have questionnaireCompleted set
            if (!user.questionnaireCompleted) {
              user.questionnaireCompleted = true;
              await user.save();
            }
            return done(null, user);
          }

          // Check if user exists with same email (link accounts)
          const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
          if (email) {
            user = await User.findOne({ email });
            if (user) {
              // Link Microsoft account to existing user
              user.microsoftId = profile.id;
              user.authProvider = 'microsoft';
              user.questionnaireCompleted = true; // OAuth users skip questionnaire
              await user.save();
              return done(null, user);
            }
          }

          // Create new user
          const newUser = new User({
            email: email,
            username: profile.displayName || email?.split('@')[0],
            microsoftId: profile.id,
            authProvider: 'microsoft',
            isVerified: true, // Microsoft emails are already verified
            questionnaireCompleted: true, // OAuth users skip the questionnaire
            role: 'user'
          });

          await newUser.save();
          done(null, newUser);
        } catch (error) {
          console.error('Microsoft OAuth error:', error);
          done(error, null);
        }
      }
    )
  );
}

module.exports = passport;
