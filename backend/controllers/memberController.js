const Member = require('../models/Member');

exports.getAllMembers = async (req, res) => {
    try {
        const members = await Member.find().sort({ joinDate: -1 });
        res.json(members);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createMember = async (req, res) => {
    const member = new Member(req.body);
    try {
        const newMember = await member.save();
        res.status(201).json(newMember);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateMember = async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(member);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteMember = async (req, res) => {
    try {
        console.log('Backend: Delete request received for ID:', req.params.id);
        const deletedMember = await Member.findByIdAndDelete(req.params.id);
        if (!deletedMember) {
            console.log('Backend: Member not found with ID:', req.params.id);
            return res.status(404).json({ message: 'Member not found' });
        }
        console.log('Backend: Member deleted successfully:', req.params.id);
        res.json({ message: 'Member deleted' });
    } catch (err) {
        console.error('Backend: Delete error:', err);
        res.status(500).json({ message: err.message });
    }
};
