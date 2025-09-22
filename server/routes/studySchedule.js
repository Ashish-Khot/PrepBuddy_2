const express = require('express');
const router = express.Router();
const StudyEvent = require('../models/StudyEvent');
const auth = require('../middleware/auth');

// Get all study events for user
router.get('/', auth, async (req, res, next) => {
  try {
    const events = await StudyEvent.find({ user: req.user.id });
    res.json(events);
  } catch (err) {
    next(err);
  }
});

// Add event
router.post('/', auth, async (req, res, next) => {
  try {
    const event = new StudyEvent({ ...req.body, user: req.user.id });
    await event.save();
    res.json(event);
  } catch (err) {
    next(err);
  }
});

// Edit event
router.put('/:id', auth, async (req, res, next) => {
  try {
    const event = await StudyEvent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(event);
  } catch (err) {
    next(err);
  }
});

// Delete event
router.delete('/:id', auth, async (req, res, next) => {
  try {
    await StudyEvent.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
