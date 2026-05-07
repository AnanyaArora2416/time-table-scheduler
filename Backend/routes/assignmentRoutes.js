const express = require('express');
const router = express.Router();

const {
  createAssignment,
  listAssignments,
  submitAssignment
} = require('../controllers/assignmentController');

const { auth, permit } = require('../middlewares/authMiddleware');
const { teacherUpload, studentUpload } = require('../middlewares/upload');

// Teacher creates assignment
router.post(
  '/create',
  auth,
  permit('Teacher', 'Admin'),
  teacherUpload.single('file'),
  createAssignment
);

// Student submits
router.post(
  '/submit/:id',
  auth,
  permit('Student'),
  studentUpload.single('file'),
  submitAssignment
);

// List all
router.get('/list', auth, listAssignments);

module.exports = router;
