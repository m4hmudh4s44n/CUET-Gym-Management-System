const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    issue: { type: String, required: true },
    date: { type: Date, default: Date.now },
    status: { type: String, default: 'Open', enum: ['Open', 'Resolved'] }
});

const equipmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    status: { type: String, enum: ['Available', 'Under Maintenance', 'Needs Repair'], default: 'Available' },
    lastService: { type: Date },
    purchaseDate: { type: Date },
    reports: [reportSchema]
});

module.exports = mongoose.model('Equipment', equipmentSchema);
