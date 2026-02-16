const User = require('../models/User');
const Questionnaire = require('../models/Questionnaire');
const Question = require('../models/Question');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// Generate temporary token for questionnaire completion (short-lived)
const generateTempToken = (id) => {
  return jwt.sign({ id, temp: true }, process.env.JWT_SECRET, {
    expiresIn: '1h' // 1 hour to complete questionnaire
  });
};

// @desc    Register user - Step 1: Create account and return questionnaire
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email or username already exists'
      });
    }

    // Create user (questionnaire not completed yet)
    const user = await User.create({
      username,
      email,
      password,
      questionnaireCompleted: false
    });

    // Get registration questionnaire
    const questionnaire = await Questionnaire.findOne({
      isRegistrationQuestionnaire: true,
      isActive: true,
      isDeleted: false
    }).populate('questions');

    if (!questionnaire) {
      // If no registration questionnaire exists, complete registration without it
      const token = generateToken(user._id);
      user.questionnaireCompleted = true;
      await user.save();
      
      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        data: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role
        }
      });
    }

    // Generate temporary token for questionnaire completion
    const tempToken = generateTempToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created. Please complete the registration questionnaire.',
      requiresQuestionnaire: true,
      tempToken,
      questionnaire: {
        id: questionnaire._id,
        title: questionnaire.title,
        description: questionnaire.description,
        questions: questionnaire.questions
      },
      data: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering user',
      error: error.message
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // Check if password matches (only for local auth users)
    if (user.password) {
      const isMatch = await user.comparePassword(password);

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }
    } else {
      // OAuth user trying to login with password
      return res.status(400).json({
        success: false,
        message: `Ce compte utilise ${user.authProvider}. Veuillez vous connecter avec ${user.authProvider}.`
      });
    }

    // Check if user has 2FA enabled
    if (user.twoFactorEnabled) {
      return res.status(200).json({
        success: true,
        message: 'Code 2FA requis',
        requires2FA: true,
        email: user.email
      });
    }

    // Check if user has completed the registration questionnaire
    if (!user.questionnaireCompleted) {
      // Get the registration questionnaire
      const registrationQuestionnaire = await Questionnaire.findOne({
        isRegistrationQuestionnaire: true,
        isActive: true,
        isDeleted: false
      }).populate('questions');

      if (registrationQuestionnaire) {
        // Generate temporary token for questionnaire completion
        const tempToken = generateTempToken(user._id);

        return res.status(200).json({
          success: true,
          message: 'Please complete the registration questionnaire to continue',
          requiresQuestionnaire: true,
          tempToken,
          questionnaire: registrationQuestionnaire,
          data: {
            id: user._id,
            username: user.username,
            email: user.email
          }
        });
      }
    }

    // Generate full access token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      requiresQuestionnaire: false,
      token,
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        questionnaireCompleted: user.questionnaireCompleted
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error logging in',
      error: error.message
    });
  }
};

// @desc    Logout user
// @route   GET /api/auth/logout
// @access  Public
exports.logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('personalInfo');

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user data',
      error: error.message
    });
  }
};

// @desc    Complete registration questionnaire and get full access token
// @route   POST /api/auth/complete-questionnaire
// @access  Private (with temp token)
exports.completeQuestionnaire = async (req, res) => {
  try {
    const { answers } = req.body;
    const userId = req.user.id;

    // Verify this is being called with the temp token
    if (!req.user.temp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid token type'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already completed
    if (user.questionnaireCompleted) {
      const token = generateToken(user._id);
      return res.status(200).json({
        success: true,
        message: 'Questionnaire already completed',
        token,
        data: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role
        }
      });
    }

    // Get the registration questionnaire
    const questionnaire = await Questionnaire.findOne({
      isRegistrationQuestionnaire: true,
      isActive: true,
      isDeleted: false
    }).populate('questions');

    if (!questionnaire) {
      return res.status(404).json({
        success: false,
        message: 'Registration questionnaire not found'
      });
    }

    // Validate all required questions are answered
    const requiredQuestions = questionnaire.questions.filter(q => q.isRequired);
    const answeredQuestionIds = answers.map(a => a.question.toString());
    
    const missingRequired = requiredQuestions.filter(
      q => !answeredQuestionIds.includes(q._id.toString())
    );

    if (missingRequired.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please answer all required questions',
        missingQuestions: missingRequired.map(q => ({
          id: q._id,
          text: q.text
        }))
      });
    }

    // Create or update response (handles retry if previous attempt partially failed)
    const Response = require('../models/Response');
    const PersonalInfo = require('../models/PersonalInfo');

    // Delete any existing response for this user+questionnaire (retry scenario)
    await Response.deleteMany({ user: userId, questionnaire: questionnaire._id });

    const response = await Response.create({
      user: userId,
      questionnaire: questionnaire._id,
      answers
    });

    // Extract PersonalInfo from answers
    const personalInfoData = extractPersonalInfoFromAnswers(questionnaire.questions, answers);
    
    // Create or update PersonalInfo (delete old one if exists from partial retry)
    if (user.personalInfo) {
      await PersonalInfo.findByIdAndDelete(user.personalInfo);
    }
    const personalInfo = await PersonalInfo.create(personalInfoData);

    // Update response with personalInfo reference
    response.personalInfo = personalInfo._id;
    await response.save();

    // Update user
    user.personalInfo = personalInfo._id;
    user.questionnaireCompleted = true;
    await user.save();

    // Generate full access token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Questionnaire completed successfully. Welcome!',
      token,
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        questionnaireCompleted: true,
        personalInfo
      }
    });
  } catch (error) {
    console.error('completeQuestionnaire error:', error);
    res.status(500).json({
      success: false,
      message: 'Error completing questionnaire',
      error: error.message
    });
  }
};

// Helper function to extract PersonalInfo from questionnaire answers
const extractPersonalInfoFromAnswers = (questions, answers) => {
  const personalInfo = {};
  
  // Create a map of question IDs to their personalInfoField
  const questionMap = {};
  questions.forEach(q => {
    if (q.personalInfoField) {
      questionMap[q._id.toString()] = q.personalInfoField;
    }
  });
  
  // Map answers to PersonalInfo fields
  answers.forEach(answer => {
    const field = questionMap[answer.question.toString()];
    
    if (!field) return;
    
    // Handle nested fields (e.g., 'address.street')
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      personalInfo[parent] = personalInfo[parent] || {};
      
      if (parent === 'preferences') {
        personalInfo[parent][child] = answer.value === 'true' || answer.value === true;
      } else {
        personalInfo[parent][child] = answer.value;
      }
    } else {
      if (field === 'dateOfBirth') {
        personalInfo[field] = new Date(answer.value);
      } else {
        personalInfo[field] = answer.value;
      }
    }
  });
  
  return personalInfo;
};
