const express = require('express');
const router = express.Router();
const {
  createSchedule,
  getSchedules,
  updateSchedule,
  deleteSchedule
} = require('../controllers/timetableController');

const { auth, permit } = require('../middlewares/authMiddleware');

router.post('/create', auth, permit('Admin'), createSchedule);
router.get('/all', auth, getSchedules);
router.put('/:id', auth, permit('Admin'), updateSchedule);
router.delete('/:id', auth, permit('Admin'), deleteSchedule);

module.exports = router;
