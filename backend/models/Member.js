const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    status: { type: String, enum: ['Active', 'Inactive', 'Pending'], default: 'Active' },
    joinDate: { type: Date, default: Date.now },
    plan: { type: String, default: 'Standard' },
    phone: { type: String },
    gender: { type: String }
});

module.exports = mongoose.model('Member', memberSchema);
