const Questionnaire = require('../models/Questionnaire');
const Question = require('../models/Question');
const Response = require('../models/Response');

// @desc    Get all active questionnaires
// @route   GET /api/questionnaires
// @access  Public
exports.getQuestionnaires = async (req, res) => {
  try {
    const questionnaires = await Questionnaire.find({ 
      isActive: true, 
      isDeleted: false 
    }).populate('questions');

    res.status(200).json({
      success: true,
      count: questionnaires.length,
      data: questionnaires
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching questionnaires',
      error: error.message
    });
  }
};

// @desc    Get single questionnaire
// @route   GET /api/questionnaires/:id
// @access  Public
exports.getQuestionnaire = async (req, res) => {
  try {
    const questionnaire = await Questionnaire.findOne({
      _id: req.params.id,
      isDeleted: false
    }).populate('questions');

    if (!questionnaire) {
      return res.status(404).json({
        success: false,
        message: 'Questionnaire not found'
      });
    }

    res.status(200).json({
      success: true,
      data: questionnaire
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching questionnaire',
      error: error.message
    });
  }
};

// @desc    Get registration questionnaire
// @route   GET /api/questionnaires/registration
// @access  Public
exports.getRegistrationQuestionnaire = async (req, res) => {
  try {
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

    res.status(200).json({
      success: true,
      data: questionnaire
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching registration questionnaire',
      error: error.message
    });
  }
};

// @desc    Create questionnaire
// @route   POST /api/questionnaires
// @access  Private/Admin
exports.createQuestionnaire = async (req, res) => {
  try {
    const { title, description, questions: questionsData, isRegistrationQuestionnaire } = req.body;

    // Create questions first
    const questions = await Question.insertMany(questionsData);
    const questionIds = questions.map(q => q._id);

    // Create questionnaire
    const questionnaire = await Questionnaire.create({
      title,
      description,
      questions: questionIds,
      isRegistrationQuestionnaire: isRegistrationQuestionnaire || false
    });

    const populatedQuestionnaire = await Questionnaire.findById(questionnaire._id)
      .populate('questions');

    res.status(201).json({
      success: true,
      message: 'Questionnaire created successfully',
      data: populatedQuestionnaire
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating questionnaire',
      error: error.message
    });
  }
};

// @desc    Update questionnaire
// @route   PUT /api/questionnaires/:id
// @access  Private/Admin
exports.updateQuestionnaire = async (req, res) => {
  try {
    const { title, description, isActive } = req.body;

    const questionnaire = await Questionnaire.findByIdAndUpdate(
      req.params.id,
      { title, description, isActive },
      { new: true, runValidators: true }
    ).populate('questions');

    if (!questionnaire) {
      return res.status(404).json({
        success: false,
        message: 'Questionnaire not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Questionnaire updated successfully',
      data: questionnaire
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating questionnaire',
      error: error.message
    });
  }
};

// @desc    Delete questionnaire (soft delete)
// @route   DELETE /api/questionnaires/:id
// @access  Private/Admin
exports.deleteQuestionnaire = async (req, res) => {
  try {
    const questionnaire = await Questionnaire.findById(req.params.id);

    if (!questionnaire) {
      return res.status(404).json({
        success: false,
        message: 'Questionnaire not found'
      });
    }

    questionnaire.isDeleted = true;
    await questionnaire.save();

    res.status(200).json({
      success: true,
      message: 'Questionnaire deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting questionnaire',
      error: error.message
    });
  }
};

// @desc    Submit questionnaire response (for non-registration questionnaires)
// @route   POST /api/questionnaires/:id/submit
// @access  Private
// NOTE: Registration questionnaire must be submitted via POST /api/auth/complete-questionnaire
exports.submitResponse = async (req, res) => {
  try {
    const { answers } = req.body;

    const questionnaire = await Questionnaire.findOne({
      _id: req.params.id,
      isActive: true,
      isDeleted: false
    }).populate('questions');

    if (!questionnaire) {
      return res.status(404).json({
        success: false,
        message: 'Questionnaire not found or not active'
      });
    }

    // Block registration questionnaire submissions through this route
    if (questionnaire.isRegistrationQuestionnaire) {
      return res.status(400).json({
        success: false,
        message: 'Registration questionnaire must be submitted through /api/auth/complete-questionnaire'
      });
    }

    // Check if user already responded
    const existingResponse = await Response.findOne({
      user: req.user.id,
      questionnaire: req.params.id
    });

    if (existingResponse) {
      return res.status(400).json({
        success: false,
        message: 'You have already submitted a response to this questionnaire'
      });
    }

    // Create response
    const response = await Response.create({
      user: req.user.id,
      questionnaire: req.params.id,
      answers
    });

    res.status(201).json({
      success: true,
      message: 'Response submitted successfully',
      data: response
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting response',
      error: error.message
    });
  }
};

// @desc    Get current user's responses
// @route   GET /api/questionnaires/user/responses
// @access  Private
exports.getMyResponses = async (req, res) => {
  try {
    const responses = await Response.find({ user: req.user.id })
      .populate('questionnaire', 'title description')
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      count: responses.length,
      data: responses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching responses',
      error: error.message
    });
  }
};
