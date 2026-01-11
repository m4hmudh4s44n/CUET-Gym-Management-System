const Schedule = require('../models/Schedule');

// @desc    Get all schedules
// @route   GET /api/schedule
// @access  Public
const getSchedules = async (req, res) => {
    try {
        // Sort by day? We might need custom sorting logic or just return all
        // Custom sort order
        const daysOrder = { 'Sunday': 1, 'Monday': 2, 'Tuesday': 3, 'Wednesday': 4, 'Thursday': 5, 'Friday': 6, 'Saturday': 7 };

        const schedules = await Schedule.find({});

        const sortedSchedules = schedules.sort((a, b) => {
            return (daysOrder[a.day] || 99) - (daysOrder[b.day] || 99);
        });

        res.json(sortedSchedules);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a schedule
// @route   POST /api/schedule
// @access  Private/Admin
const createSchedule = async (req, res) => {
    const { day, maleStudentTime, femaleStudentTime, staffTime } = req.body;

    if (!day) {
        return res.status(400).json({ message: 'Day is required' });
    }

    try {
        const scheduleExists = await Schedule.findOne({ day });
        if (scheduleExists) {
            return res.status(400).json({ message: 'Schedule for this day already exists' });
        }

        const schedule = await Schedule.create({
            day,
            maleStudentTime,
            femaleStudentTime,
            staffTime
        });

        res.status(201).json(schedule);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a schedule
// @route   PUT /api/schedule/:id
// @access  Private/Admin
const updateSchedule = async (req, res) => {
    try {
        const schedule = await Schedule.findById(req.params.id);

        if (schedule) {
            schedule.day = req.body.day || schedule.day;
            schedule.maleStudentTime = req.body.maleStudentTime || schedule.maleStudentTime;
            schedule.femaleStudentTime = req.body.femaleStudentTime || schedule.femaleStudentTime;
            schedule.staffTime = req.body.staffTime || schedule.staffTime;

            const updatedSchedule = await schedule.save();
            res.json(updatedSchedule);
        } else {
            res.status(404).json({ message: 'Schedule not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a schedule
// @route   DELETE /api/schedule/:id
// @access  Private/Admin
const deleteSchedule = async (req, res) => {
    try {
        const schedule = await Schedule.findById(req.params.id);

        if (schedule) {
            await schedule.deleteOne();
            res.json({ message: 'Schedule removed' });
        } else {
            res.status(404).json({ message: 'Schedule not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSchedules,
    createSchedule,
    updateSchedule,
    deleteSchedule
};
