const mongoose = require('mongoose');

const equipmentRequestSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String }, // Can be a URL or Base64 string
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional: link to user if logged in
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('EquipmentRequest', equipmentRequestSchema);
