const express = require('express');
const router = express.Router();
const {
    getSchedules,
    createSchedule,
    updateSchedule,
    deleteSchedule
} = require('../controllers/scheduleController');
// Middleware not used in this project's simple implementation
// const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getSchedules).post(createSchedule);
router.route('/:id').put(updateSchedule).delete(deleteSchedule);

module.exports = router;
