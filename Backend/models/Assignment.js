const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  description: String,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dueDate: { type: Date, required: true },
  lmsLink: String,

  // Teacher uploads assignment PDF (optional)
  teacherFile: String, // URL/path to teacher-uploaded file

  // Student uploads (multiple students, one per user)
  submissions: [
    {
      studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      file: String, // path to student uploaded PDF
      submittedAt: Date
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);
