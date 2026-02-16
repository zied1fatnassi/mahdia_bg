const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - require full authentication (questionnaire completed)
exports.protect = async (req, res, next) => {
  let token;

  // Check for token in header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if it's a temporary token (for questionnaire completion)
    if (decoded.temp) {
      return res.status(401).json({
        success: false,
        message: 'Please complete the registration questionnaire first'
      });
    }
    
    // Get user from token
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!req.user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'User account is deactivated'
      });
    }

    // Check if user has completed registration questionnaire
    if (!req.user.questionnaireCompleted) {
      return res.status(403).json({
        success: false,
        message: 'Please complete the registration questionnaire to access this feature',
        requiresQuestionnaire: true
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
};

// Protect routes with temp token - for questionnaire completion only
exports.protectTemp = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from token
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    // Store temp flag in request
    req.user = user;
    req.user.temp = decoded.temp || false;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
};

// Authorize specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role '${req.user.role}' is not authorized to access this route`
      });
    }
    next();
  };
};

// Check if user is any admin type
exports.isAdmin = (req, res, next) => {
  const adminRoles = ['superadmin', 'analyst', 'moderator'];
  if (!adminRoles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
  }
  next();
};

// Check if user is superadmin
exports.isSuperAdmin = (req, res, next) => {
  if (req.user.role !== 'superadmin') {
    return res.status(403).json({
      success: false,
      message: 'Super admin access required'
    });
  }
  next();
};

// Check if user is analyst (questionnaire admin)
exports.isAnalyst = (req, res, next) => {
  if (!['superadmin', 'analyst'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Analyst access required'
    });
  }
  next();
};

// Check if user is moderator (content supervisor)
exports.isModerator = (req, res, next) => {
  if (!['superadmin', 'moderator'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Moderator access required'
    });
  }
  next();
};
