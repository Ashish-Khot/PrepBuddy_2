const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String, // 'video', 'quiz', etc.
  videoUrl: String,
  duration: String,
  completed: Boolean
});

const moduleSchema = new mongoose.Schema({
  name: String,
  lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema({
  name: String,
  code: String,
  description: String,
  instructor: String,
  icon: String,
  color: String,
  duration: String,
  rating: Number,
  modules: [moduleSchema],
  resources: [{ name: String, url: String }],
  gameLevels: [{ task: String, unlocked: Boolean }]
});

module.exports = mongoose.model('Course', courseSchema);
