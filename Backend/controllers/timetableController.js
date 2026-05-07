// backend/controllers/timetableController.js
const Timetable = require('../models/Timetable');

// Admin: create schedule
exports.createSchedule = async (req, res) => {
  try {
    const {
      subject,
      teacherName,
      classroom,
      date,
      startTime,
      endTime,
      type,
      labAssistRequired,
      labMessage
    } = req.body;

    console.log('Received schedule payload:', req.body);

    if (!subject || !teacherName || !classroom || !date || !startTime || !endTime) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const schedule = new Timetable({
      subject,
      teacherName,
      classroom,
      date,
      startTime,
      endTime,
      type: type || 'Lecture',
      labAssistRequired: !!labAssistRequired,
      labMessage: labMessage || ''
    });

    await schedule.save();
    res.json({ message: 'Schedule created', schedule });
  } catch (err) {
    console.error('createSchedule error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Everyone: get all schedules (filtering is done on frontend based on role)
exports.getSchedules = async (req, res) => {
  try {
    const schedules = await Timetable.find().sort({ date: 1, startTime: 1 });
    res.json(schedules);
  } catch (err) {
    console.error('getSchedules error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin: update schedule
exports.updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Timetable.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.json({ message: 'Schedule updated', schedule: updated });
  } catch (err) {
    console.error('updateSchedule error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin: delete schedule
exports.deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Timetable.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.json({ message: 'Schedule deleted' });
  } catch (err) {
    console.error('deleteSchedule error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
