const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    memberId: { type: String, unique: true, sparse: true }, // Custom ID (e.g., 2104128)
    password: { type: String, required: true },
    gender: { type: String, enum: ['Male', 'Female'], default: 'Male' },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
