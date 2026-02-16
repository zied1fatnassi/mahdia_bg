const Post = require('../models/Post');
const Comment = require('../models/Comment');

// @desc    Get all published posts (for consultation)
// @route   GET /api/posts
// @access  Public (Visitor + User)
exports.getAllPosts = async (req, res) => {
  try {
    const { type, category, level, page = 1, limit = 10, search } = req.query;

    const query = { status: 'published', isDeleted: false };

    if (type) query.type = type;
    if (category) query.category = category;
    if (level) query.level = level;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { body: { $regex: search, $options: 'i' } }
      ];
    }

    const posts = await Post.find(query)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level')
      .sort({ publishedAt: -1 })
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
      message: 'Error fetching posts',
      error: error.message
    });
  }
};

// @desc    Get single post by ID or slug
// @route   GET /api/posts/:idOrSlug
// @access  Public (Visitor + User)
exports.getPostById = async (req, res) => {
  try {
    const { idOrSlug } = req.params;

    let query = { isDeleted: false };
    if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
      query._id = idOrSlug;
    } else {
      query.slug = idOrSlug;
    }

    const post = await Post.findOne(query)
      .populate('author', 'username email')
      .populate('category', 'title description')
      .populate('level', 'name level description')
      .populate({
        path: 'comments',
        match: { isApproved: true },
        populate: { path: 'author', select: 'username' }
      });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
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
      message: 'Error fetching post',
      error: error.message
    });
  }
};

// @desc    Get current user's posts
// @route   GET /api/posts/my-posts
// @access  Private (User)
exports.getMyPosts = async (req, res) => {
  try {
    const { type, status, page = 1, limit = 10 } = req.query;

    const query = { author: req.user.id, isDeleted: false };

    if (type) query.type = type;
    if (status) query.status = status;

    const posts = await Post.find(query)
      .populate('category', 'title')
      .populate('level', 'name level')
      .sort({ createdAt: -1 })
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
      message: 'Error fetching your posts',
      error: error.message
    });
  }
};

// @desc    Create a new article post
// @route   POST /api/posts/article
// @access  Private (User)
exports.createArticlePost = async (req, res) => {
  try {
    const { title, body, status, category, level, articleData } = req.body;

    // Create Post with embedded articleData
    const post = await Post.create({
      type: 'article',
      title,
      body,
      status: status || 'draft',
      author: req.user.id,
      category,
      level,
      articleData: {
        content: articleData?.content || body,
        summary: articleData?.summary,
        readTime: articleData?.readTime || Math.ceil((articleData?.content || body || '').split(/\s+/).length / 200),
        tags: articleData?.tags,
        featuredImage: articleData?.featuredImage,
        seo: articleData?.seo
      }
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level');

    res.status(201).json({
      success: true,
      message: 'Article post created successfully',
      data: populatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating article post',
      error: error.message
    });
  }
};

// @desc    Create a new event post
// @route   POST /api/posts/event
// @access  Private (User)
exports.createEventPost = async (req, res) => {
  try {
    const { title, body, status, category, level, eventData } = req.body;

    // Validate dates
    if (new Date(eventData?.startDate) < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Start date cannot be in the past'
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
        startDate: eventData?.startDate,
        endDate: eventData?.endDate || eventData?.startDate,
        location: eventData?.location,
        venue: eventData?.venue,
        isOnline: eventData?.isOnline || false,
        meetingLink: eventData?.meetingLink,
        capacity: eventData?.capacity,
        registeredUsers: [],
        eventImage: eventData?.eventImage
      }
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level');

    res.status(201).json({
      success: true,
      message: 'Event post created successfully',
      data: populatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating event post',
      error: error.message
    });
  }
};

// @desc    Update a post (only owner can update)
// @route   PUT /api/posts/:id
// @access  Private (User - owner or Admin)
exports.updatePost = async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && !['superadmin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this post'
      });
    }

    const { title, body, status, category, level, articleData, eventData } = req.body;

    // Update Post fields
    if (title) post.title = title;
    if (body) post.body = body;
    if (status) post.status = status;
    if (category) post.category = category;
    if (level) post.level = level;

    // Update embedded articleData if type is article
    if (post.type === 'article' && articleData) {
      if (!post.articleData) post.articleData = {};
      if (articleData.content) post.articleData.content = articleData.content;
      if (articleData.summary) post.articleData.summary = articleData.summary;
      if (articleData.readTime) post.articleData.readTime = articleData.readTime;
      if (articleData.tags) post.articleData.tags = articleData.tags;
      if (articleData.featuredImage) post.articleData.featuredImage = articleData.featuredImage;
      if (articleData.seo) post.articleData.seo = { ...post.articleData.seo, ...articleData.seo };
    }

    // Update embedded eventData if type is event
    if (post.type === 'event' && eventData) {
      if (!post.eventData) post.eventData = {};
      if (eventData.startDate) post.eventData.startDate = eventData.startDate;
      if (eventData.endDate) post.eventData.endDate = eventData.endDate;
      if (eventData.location) post.eventData.location = eventData.location;
      if (eventData.venue) post.eventData.venue = eventData.venue;
      if (typeof eventData.isOnline === 'boolean') post.eventData.isOnline = eventData.isOnline;
      if (eventData.meetingLink) post.eventData.meetingLink = eventData.meetingLink;
      if (eventData.capacity) post.eventData.capacity = eventData.capacity;
      if (eventData.eventImage) post.eventData.eventImage = eventData.eventImage;
    }

    await post.save();

    const updatedPost = await Post.findById(post._id)
      .populate('author', 'username email')
      .populate('category', 'title')
      .populate('level', 'name level');

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: error.message
    });
  }
};

// @desc    Delete a post (soft delete, only owner can delete)
// @route   DELETE /api/posts/:id
// @access  Private (User - owner or Admin)
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && !['superadmin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this post'
      });
    }

    // Soft delete
    post.isDeleted = true;
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: error.message
    });
  }
};

// @desc    Add comment to a post
// @route   POST /api/posts/:id/comments
// @access  Private (User)
exports.addComment = async (req, res) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      status: 'published',
      isDeleted: false
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const comment = await Comment.create({
      content: req.body.content,
      rating: req.body.rating,
      post: post._id,
      author: req.user.id
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate('author', 'username');

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: populatedComment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding comment',
      error: error.message
    });
  }
};

// @desc    Get comments for a post
// @route   GET /api/posts/:id/comments
// @access  Public (Visitor + User)
exports.getPostComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.id,
      isApproved: true
    })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching comments',
      error: error.message
    });
  }
};

// @desc    Register for an event
// @route   POST /api/posts/:id/register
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
        message: 'Event post not found'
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
// @route   DELETE /api/posts/:id/register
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
        message: 'Event post not found'
      });
    }

    const index = post.eventData.registeredUsers.indexOf(req.user.id);
    if (index === -1) {
      return res.status(400).json({
        success: false,
        message: 'You are not registered for this event'
      });
    }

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

// @desc    Toggle reaction on a post
// @route   POST /api/posts/:id/react
// @access  Private (User)
exports.toggleReaction = async (req, res) => {
  try {
    const { type } = req.body;

    // Validate reaction type
    const validTypes = ['like', 'celebrate', 'support', 'love', 'insightful'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid reaction type'
      });
    }

    const post = await Post.findOne({
      _id: req.params.id,
      status: 'published',
      isDeleted: false
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Initialize reactions array if needed
    if (!post.reactions) {
      post.reactions = [];
    }

    // Check if user already reacted
    const existingReactionIndex = post.reactions.findIndex(
      r => r.user.toString() === req.user.id
    );

    if (existingReactionIndex > -1) {
      if (post.reactions[existingReactionIndex].type === type) {
        // Same reaction: toggle off (remove)
        post.reactions.splice(existingReactionIndex, 1);
      } else {
        // Different reaction: update
        post.reactions[existingReactionIndex].type = type;
      }
    } else {
      // New reaction: add
      post.reactions.push({
        user: req.user.id,
        type
      });
    }

    await post.save();

    // Calculate reaction counts
    const reactions = post.reactions.reduce((acc, curr) => {
      acc[curr.type] = (acc[curr.type] || 0) + 1;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: {
        reactions,
        userReaction: post.reactions.find(r => r.user.toString() === req.user.id)?.type || null,
        totalReactions: post.reactions.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling reaction',
      error: error.message
    });
  }
};
