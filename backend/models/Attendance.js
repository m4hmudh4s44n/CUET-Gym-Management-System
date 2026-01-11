const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    gender: { type: String },
    hall: { type: String },
    date: { type: String, required: true }, // YYYY-MM-DD
    time: { type: String, required: true }, // HH:MM AM/PM
    exitTime: { type: String }, // HH:MM AM/PM
    status: { type: String, default: 'Present' }
});

module.exports = mongoose.model('Attendance', attendanceSchema);
