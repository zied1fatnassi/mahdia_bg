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
          // Extract profile information from Google
          const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
          const firstName = profile.name?.givenName || '';
          const lastName = profile.name?.familyName || '';
          const profilePicture = profile.photos && profile.photos[0] ? profile.photos[0].value : null;
          const displayName = profile.displayName || `${firstName} ${lastName}`.trim() || email?.split('@')[0];

          // Check if user already exists with this Google ID
          let user = await User.findOne({ googleId: profile.id });

          if (user) {
            // Update profile info if changed
            let needsUpdate = !user.questionnaireCompleted;

            if (firstName && user.firstName !== firstName) {
              user.firstName = firstName;
              needsUpdate = true;
            }
            if (lastName && user.lastName !== lastName) {
              user.lastName = lastName;
              needsUpdate = true;
            }
            if (profilePicture && user.profilePicture !== profilePicture) {
              user.profilePicture = profilePicture;
              needsUpdate = true;
            }
            if (!user.questionnaireCompleted) {
              user.questionnaireCompleted = true;
            }

            if (needsUpdate) {
              await user.save();
            }
            return done(null, user);
          }

          // Check if user exists with same email (link accounts)
          if (email) {
            user = await User.findOne({ email });
            if (user) {
              // Link Google account to existing user and update profile
              user.googleId = profile.id;
              user.authProvider = 'google';
              user.questionnaireCompleted = true;
              user.firstName = firstName || user.firstName;
              user.lastName = lastName || user.lastName;
              user.profilePicture = profilePicture || user.profilePicture;
              await user.save();
              return done(null, user);
            }
          }

          // Create new user with full profile data
          const newUser = new User({
            email: email,
            username: displayName,
            googleId: profile.id,
            authProvider: 'google',
            isVerified: true,
            questionnaireCompleted: true,
            firstName: firstName,
            lastName: lastName,
            profilePicture: profilePicture,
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
          // Extract profile information from Microsoft
          const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
          const firstName = profile.name?.givenName || '';
          const lastName = profile.name?.familyName || '';
          const profilePicture = profile.photos && profile.photos[0] ? profile.photos[0].value : null;
          const displayName = profile.displayName || `${firstName} ${lastName}`.trim() || email?.split('@')[0];

          // Check if user already exists with this Microsoft ID
          let user = await User.findOne({ microsoftId: profile.id });

          if (user) {
            // Update profile info if changed
            let needsUpdate = !user.questionnaireCompleted;

            if (firstName && user.firstName !== firstName) {
              user.firstName = firstName;
              needsUpdate = true;
            }
            if (lastName && user.lastName !== lastName) {
              user.lastName = lastName;
              needsUpdate = true;
            }
            if (profilePicture && user.profilePicture !== profilePicture) {
              user.profilePicture = profilePicture;
              needsUpdate = true;
            }
            if (!user.questionnaireCompleted) {
              user.questionnaireCompleted = true;
            }

            if (needsUpdate) {
              await user.save();
            }
            return done(null, user);
          }

          // Check if user exists with same email (link accounts)
          if (email) {
            user = await User.findOne({ email });
            if (user) {
              // Link Microsoft account to existing user and update profile
              user.microsoftId = profile.id;
              user.authProvider = 'microsoft';
              user.questionnaireCompleted = true;
              user.firstName = firstName || user.firstName;
              user.lastName = lastName || user.lastName;
              user.profilePicture = profilePicture || user.profilePicture;
              await user.save();
              return done(null, user);
            }
          }

          // Create new user with full profile data
          const newUser = new User({
            email: email,
            username: displayName,
            microsoftId: profile.id,
            authProvider: 'microsoft',
            isVerified: true,
            questionnaireCompleted: true,
            firstName: firstName,
            lastName: lastName,
            profilePicture: profilePicture,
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
