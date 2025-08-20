// backend/src/models/Event.js

const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, default: 'Sede da Igreja' },
});

module.exports = mongoose.model('Event', EventSchema);