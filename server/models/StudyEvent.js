const mongoose = require('mongoose');

const studyEventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  description: String,
  date: String,
  time: String,
  duration: Number,
  category: String,
  priority: String
});

module.exports = mongoose.model('StudyEvent', studyEventSchema);
