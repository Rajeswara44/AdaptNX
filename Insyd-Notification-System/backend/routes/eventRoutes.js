const express = require('express');
const { createEvent, getEvents, getEventsByUser } = require('../controllers/eventController');

const router = express.Router();

// Route to create a new event
router.post('/', createEvent);

// Route to get all events
router.get('/', getEvents);

// Route to get events by user
router.get('/user/:userId', getEventsByUser);

module.exports = router;
