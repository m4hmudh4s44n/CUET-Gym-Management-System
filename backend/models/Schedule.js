const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
    day: {
        type: String,
        required: true,
        unique: true,
        enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    },
    maleStudentTime: {
        type: String,
        default: ''
    },
    femaleStudentTime: {
        type: String,
        default: ''
    },
    staffTime: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Schedule', scheduleSchema);
