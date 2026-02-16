const Post = require('../models/Post');

// @desc    Get all published events
// @route   GET /api/events
// @access  Public (Visitor + User)
exports.getAllEvents = async (req, res) => {
  try {
    const { category, level, upcoming, online, page = 1, limit = 10, search } = req.query;
    
    const query = { 
      type: 'event', 
      status: 'published', 
      isDeleted: false 
    };
    
    if (category) query.category = category;
    if (level) query.level = level;
    if (online === 'true') query['eventData.isOnline'] = true;
    if (online === 'false') query['eventData.isOnline'] = false;

    // Filter for upcoming events only
    if (upcoming === 'true') {
      query['eventData.startDate'] = { $gt: new Date() };
    }

    // Search in title, body, or location
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { body: { $regex: search, $options: 'i' } },
        { 'eventData.location': { $regex: search, $options: 'i' } },
        { 'eventData.venue': { $regex: search, $options: 'i' } }
      ];
    }

    const posts = await Post.find(query)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level')
      .sort({ 'eventData.startDate': 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Post.countDocuments(query);

    res.status(200).json({
      success: true,
      count: posts.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
};

// @desc    Get upcoming events
// @route   GET /api/events/upcoming
// @access  Public (Visitor + User)
exports.getUpcomingEvents = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const posts = await Post.find({
      type: 'event',
      status: 'published',
      isDeleted: false,
      'eventData.startDate': { $gt: new Date() }
    })
      .populate('author', 'username email')
      .populate('category', 'title')
      .sort({ 'eventData.startDate': 1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching upcoming events',
      error: error.message
    });
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public (Visitor + User)
exports.getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    
    let query = { type: 'event', isDeleted: false };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query._id = id;
    } else {
      query.slug = id;
    }

    const post = await Post.findOne(query)
      .populate('author', 'username email')
      .populate('category', 'title description')
      .populate('level', 'name level description')
      .populate('eventData.registeredUsers', 'username email')
      .populate({
        path: 'comments',
        match: { isApproved: true },
        populate: { path: 'author', select: 'username' }
      });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Increment view count
    post.viewCount += 1;
    await post.save();

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching event',
      error: error.message
    });
  }
};

// @desc    Get current user's events
// @route   GET /api/events/my-events
// @access  Private (User)
exports.getMyEvents = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    const query = { 
      author: req.user.id, 
      type: 'event',
      isDeleted: false 
    };
    
    if (status) query.status = status;

    const events = await Post.find(query)
      .populate('category', 'title')
      .populate('level', 'name level')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Post.countDocuments(query);

    res.status(200).json({
      success: true,
      count: events.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching your events',
      error: error.message
    });
  }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private (User)
exports.createEvent = async (req, res) => {
  try {
    const { 
      title, 
      body, 
      status, 
      category, 
      level,
      // Embedded event data
      startDate,
      endDate,
      location,
      venue,
      isOnline,
      meetingLink,
      capacity,
      eventImage
    } = req.body;

    // Validate dates
    if (new Date(startDate) < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Start date cannot be in the past'
      });
    }

    if (endDate && new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    // Create Post with embedded eventData
    const post = await Post.create({
      type: 'event',
      title,
      body,
      status: status || 'draft',
      author: req.user.id,
      category,
      level,
      eventData: {
        startDate,
        endDate: endDate || startDate,
        location,
        venue,
        isOnline: isOnline || false,
        meetingLink,
        capacity,
        registeredUsers: [],
        eventImage
      }
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level');

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: populatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating event',
      error: error.message
    });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private (User - owner or Admin)
exports.updateEvent = async (req, res) => {
  try {
    let post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event' 
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && !['superadmin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this event'
      });
    }

    const { 
      title, 
      body, 
      status, 
      category, 
      level,
      // Embedded event data
      startDate,
      endDate,
      location,
      venue,
      isOnline,
      meetingLink,
      capacity,
      eventImage
    } = req.body;

    // Update Post fields
    if (title) post.title = title;
    if (body) post.body = body;
    if (status) post.status = status;
    if (category) post.category = category;
    if (level) post.level = level;

    // Update embedded eventData
    if (!post.eventData) post.eventData = {};
    if (startDate) post.eventData.startDate = startDate;
    if (endDate) post.eventData.endDate = endDate;
    if (location) post.eventData.location = location;
    if (venue) post.eventData.venue = venue;
    if (typeof isOnline === 'boolean') post.eventData.isOnline = isOnline;
    if (meetingLink) post.eventData.meetingLink = meetingLink;
    if (capacity) post.eventData.capacity = capacity;
    if (eventImage) post.eventData.eventImage = eventImage;

    await post.save();

    const updatedPost = await Post.findById(post._id)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level');

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: updatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating event',
      error: error.message
    });
  }
};

// @desc    Delete an event (soft delete)
// @route   DELETE /api/events/:id
// @access  Private (User - owner or Admin)
exports.deleteEvent = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event' 
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && !['superadmin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this event'
      });
    }

    // Soft delete
    post.isDeleted = true;
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting event',
      error: error.message
    });
  }
};

// @desc    Register for an event
// @route   POST /api/events/:id/register
// @access  Private (User)
exports.registerForEvent = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event',
      status: 'published',
      isDeleted: false
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if event has passed
    if (post.isPast) {
      return res.status(400).json({
        success: false,
        message: 'Cannot register for past events'
      });
    }

    // Check if event is full
    if (post.isFull) {
      return res.status(400).json({
        success: false,
        message: 'Event is at full capacity'
      });
    }

    // Check if already registered
    if (post.eventData.registeredUsers.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this event'
      });
    }

    // Register user
    post.eventData.registeredUsers.push(req.user.id);
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Successfully registered for event',
      data: {
        eventId: post._id,
        title: post.title,
        registeredCount: post.eventData.registeredUsers.length,
        capacity: post.eventData.capacity
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering for event',
      error: error.message
    });
  }
};

// @desc    Unregister from an event
// @route   DELETE /api/events/:id/register
// @access  Private (User)
exports.unregisterFromEvent = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event',
      isDeleted: false
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if registered
    const index = post.eventData.registeredUsers.indexOf(req.user.id);
    if (index === -1) {
      return res.status(400).json({
        success: false,
        message: 'You are not registered for this event'
      });
    }

    // Unregister user
    post.eventData.registeredUsers.splice(index, 1);
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Successfully unregistered from event'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error unregistering from event',
      error: error.message
    });
  }
};

// @desc    Get events user is registered for
// @route   GET /api/events/registered
// @access  Private (User)
exports.getRegisteredEvents = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const posts = await Post.find({
      type: 'event',
      status: 'published',
      isDeleted: false,
      'eventData.registeredUsers': req.user.id
    })
      .populate('author', 'username email')
      .populate('category', 'title')
      .sort({ 'eventData.startDate': 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Post.countDocuments({
      type: 'event',
      status: 'published',
      isDeleted: false,
      'eventData.registeredUsers': req.user.id
    });

    res.status(200).json({
      success: true,
      count: posts.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching registered events',
      error: error.message
    });
  }
};

// @desc    Get event attendees (for event owner/admin)
// @route   GET /api/events/:id/attendees
// @access  Private (Owner/Admin)
exports.getEventAttendees = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event' 
    }).populate('eventData.registeredUsers', 'username email');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && !['superadmin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view attendees'
      });
    }

    res.status(200).json({
      success: true,
      count: post.eventData.registeredUsers.length,
      capacity: post.eventData.capacity,
      isFull: post.isFull,
      data: post.eventData.registeredUsers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching event attendees',
      error: error.message
    });
  }
};

// @desc    Export event to iCal format (.ics file)
// @route   GET /api/events/:id/ical
// @access  Public
exports.exportEventToICal = async (req, res) => {
  try {
    const { generateICalEvent } = require('../utils/sitemapGenerator');
    
    const post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event',
      status: 'published',
      isDeleted: false 
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    const icalContent = generateICalEvent(post);
    
    // Sanitize filename
    const filename = post.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 50);
    
    res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}.ics"`);
    res.send(icalContent);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error exporting event to iCal',
      error: error.message
    });
  }
};

// @desc    Get Google Calendar URL for event
// @route   GET /api/events/:id/google-calendar
// @access  Public
exports.getGoogleCalendarUrl = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      type: 'event',
      status: 'published',
      isDeleted: false 
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        googleCalendarUrl: post.googleCalendarUrl,
        iCalUrl: post.iCalUrl
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error getting calendar URLs',
      error: error.message
    });
  }
};
