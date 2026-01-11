const Attendance = require('../models/Attendance');

exports.getAllAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find().sort({ date: -1, time: -1 });
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.logAttendance = async (req, res) => {
    // Validate User ID Format: YYDDRRR (7 digits)
    // YY: Year, DD: Dept (01-04), RRR: Roll
    const userIdRegex = /^\d{2}(0[1-4])\d{3}$/;
    if (!userIdRegex.test(req.body.userId)) {
        return res.status(400).json({
            message: 'Invalid User ID format. Must be YYDDRRR (e.g., 2104128). Codes: 01(CE), 02(EEE), 03(ME), 04(CSE)'
        });
    }

    const attendance = new Attendance(req.body);
    try {
        const newAttendance = await attendance.save();
        res.status(201).json(newAttendance);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getAttendanceByUserId = async (req, res) => {
    try {
        const attendance = await Attendance.find({ userId: req.params.userId });
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateAttendance = async (req, res) => {
    try {
        const updatedAttendance = await Attendance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedAttendance);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
