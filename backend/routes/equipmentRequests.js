const express = require('express');
const router = express.Router();
const EquipmentRequest = require('../models/EquipmentRequest');
const auth = require('../models/User'); // We might need auth middleware if we want to secure it, but for now assuming public or simple auth

// Create a new request
router.post('/', async (req, res) => {
    try {
        const { name, description, imageUrl, requestedBy } = req.body;
        const newRequest = new EquipmentRequest({
            name,
            description,
            imageUrl,
            requestedBy
        });
        const savedRequest = await newRequest.save();
        res.status(201).json(savedRequest);
    } catch (err) {
        console.error('Error creating equipment request:', err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get all requests (Admin)
router.get('/', async (req, res) => {
    try {
        const requests = await EquipmentRequest.find().sort({ date: -1 });
        res.json(requests);
    } catch (err) {
        console.error('Error fetching equipment requests:', err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update status (Approve/Reject)
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const request = await EquipmentRequest.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!request) {
            return res.status(404).json({ message: 'Request not found' });
        }
        res.json(request);
    } catch (err) {
        console.error('Error updating request status:', err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
