const Assignment = require('../models/Assignment');

/*--------------------------
   CREATE ASSIGNMENT
---------------------------*/
exports.createAssignment = async (req, res) => {
  try {
    const { subject, description, dueDate, lmsLink } = req.body;

    if (!subject || !dueDate)
      return res.status(400).json({ message: 'Subject & due date required.' });

    const filePath = req.file ? `uploads/teacher/${req.file.filename}` : null;

    const assignment = new Assignment({
      subject,
      description,
      dueDate,
      lmsLink,
      postedBy: req.user._id,
      teacherFile: filePath,
    });

    await assignment.save();
    res.json({ message: 'Assignment created', assignment });

  } catch (err) {
    console.error('createAssignment error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/*--------------------------
   SUBMIT ASSIGNMENT
---------------------------*/
exports.submitAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file)
      return res.status(400).json({ message: 'No file uploaded' });

    const file = `uploads/student/${req.file.filename}`;

    const assignment = await Assignment.findById(id);
    if (!assignment)
      return res.status(404).json({ message: 'Assignment not found' });

    // Check if student already submitted
    const existing = assignment.submissions.find(
      s => s.studentId.toString() === req.user._id.toString()
    );

    if (existing) {
      existing.file = file;
      existing.submittedAt = new Date();
    } else {
      assignment.submissions.push({
        studentId: req.user._id,
        file,
        submittedAt: new Date(),
      });
    }

    await assignment.save();
    res.json({ message: 'Submission uploaded', assignment });

  } catch (err) {
    console.error('submitAssignment error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/*--------------------------
   LIST ASSIGNMENTS
---------------------------*/
exports.listAssignments = async (req, res) => {
  try {
    const list = await Assignment.find()
      .populate('postedBy', 'name role')
      .populate('submissions.studentId', 'name email')
      .sort({ dueDate: 1 });

    res.json(list);

  } catch (err) {
    console.error('listAssignments error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
