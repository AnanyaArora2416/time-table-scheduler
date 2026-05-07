const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  subject: { type: String, required: true },

  teacherName: { type: String, required: true },   // Just store name
  classroom: { type: String, required: true },     // e.g. "Room 204" or "Lab 301"

  date: { type: String, required: true },          // "2025-11-30"
  startTime: { type: String, required: true },     // "10:00"
  endTime: { type: String, required: true },       // "11:00"

  type: { type: String, enum: ['Lecture', 'Lab'], default: 'Lecture' },

  // For lab assistant alerts
  labAssistRequired: { type: Boolean, default: false },
  labMessage: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Timetable', timetableSchema);
