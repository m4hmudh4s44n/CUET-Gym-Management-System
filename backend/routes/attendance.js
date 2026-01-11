const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.get('/', attendanceController.getAllAttendance);
router.get('/:userId', attendanceController.getAttendanceByUserId);
router.post('/', attendanceController.logAttendance);
router.put('/:id', attendanceController.updateAttendance);

module.exports = router;
