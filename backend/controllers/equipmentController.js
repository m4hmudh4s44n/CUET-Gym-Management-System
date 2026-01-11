const Equipment = require('../models/Equipment');

exports.getAllEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.find();
        res.json(equipment);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createEquipment = async (req, res) => {
    const equipment = new Equipment(req.body);
    try {
        const newEquipment = await equipment.save();
        res.status(201).json(newEquipment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(equipment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteEquipment = async (req, res) => {
    try {
        await Equipment.findByIdAndDelete(req.params.id);
        res.json({ message: 'Equipment deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.reportIssue = async (req, res) => {
    try {
        const { issue } = req.body;
        const equipment = await Equipment.findById(req.params.id);

        if (!equipment) {
            return res.status(404).json({ message: 'Equipment not found' });
        }

        equipment.reports.push({ issue });
        equipment.status = 'Needs Repair'; // Auto-update status

        await equipment.save();
        res.json(equipment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.resolveReport = async (req, res) => {
    try {
        const { equipmentId } = req.params;
        const { reportId } = req.body;

        const equipment = await Equipment.findById(equipmentId);

        if (!equipment) {
            return res.status(404).json({ message: 'Equipment not found' });
        }

        const report = equipment.reports.id(reportId);

        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }

        // Mark report as Resolved
        report.status = 'Resolved';

        // Check if all reports are resolved
        const allResolved = equipment.reports.every(r => r.status === 'Resolved');
        if (allResolved) {
            equipment.status = 'Available'; // Auto-update to Available
        }

        await equipment.save();
        res.json(equipment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
