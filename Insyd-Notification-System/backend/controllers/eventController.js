const { v4: uuidv4 } = require('uuid');
const Event = require('../models/Event');
const notificationService = require('../services/notificationService');

// Create a new event
const createEvent = async (req, res) => {
  try {
    const { type, sourceUserId, targetUserId, data } = req.body;

    // Validate required fields
    if (!type || !sourceUserId) {
      return res.status(400).json({
        error: 'Type and sourceUserId are required'
      });
    }

    // Validate event type
    const validTypes = ['like', 'comment', 'follow', 'post_created'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        error: 'Invalid event type. Must be one of: like, comment, follow, post_created'
      });
    }

    // For follow events, targetUserId is required
    if (type !== 'post_created' && !targetUserId) {
      return res.status(400).json({
        error: 'targetUserId is required for this event type'
      });
    }

    // Create event
    const event = new Event({
      eventId: uuidv4(),
      type,
      sourceUserId,
      targetUserId,
      data: data || {}
    });

    // Save event to database
    await event.save();

    // Process event to generate notification
    const notification = await notificationService.processEvent(event);

    res.status(201).json({
      message: 'Event created successfully',
      event,
      notification: notification || 'No notification generated (user preferences or event type)'
    });

  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// Get all events (for testing and debugging)
const getEvents = async (req, res) => {
  try {
    const { limit = 50, skip = 0 } = req.query;
    
    const events = await Event.find()
      .sort({ timestamp: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit))
      .lean();

    res.json({
      events,
      total: events.length
    });

  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
};

// Get events by user
const getEventsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 50, skip = 0, type } = req.query;

    let query = {
      $or: [
        { sourceUserId: userId },
        { targetUserId: userId }
      ]
    };

    if (type) {
      query.type = type;
    }

    const events = await Event.find(query)
      .sort({ timestamp: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit))
      .lean();

    res.json({
      events,
      total: events.length
    });

  } catch (error) {
    console.error('Error fetching user events:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getEventsByUser
};
