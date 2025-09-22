const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const auth = require('../middleware/auth');

// Get all courses
router.get('/', async (req, res, next) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    next(err);
  }
});

// Get course by ID
router.get('/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
});

// Update lesson progress (dummy, for frontend)
router.post('/:id/progress', auth, async (req, res, next) => {
  // In a real app, update user's progress here
  res.json({ message: 'Progress updated' });
});

module.exports = router;
