const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    status: { type: String, enum: ['Available', 'Booked', 'Away'], default: 'Available' },
    experience: { type: String },
    contact: { type: String }
});

module.exports = mongoose.model('Trainer', trainerSchema);
