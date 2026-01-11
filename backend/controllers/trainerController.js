const Trainer = require('../models/Trainer');

exports.getAllTrainers = async (req, res) => {
    try {
        const trainers = await Trainer.find();
        res.json(trainers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createTrainer = async (req, res) => {
    const trainer = new Trainer(req.body);
    try {
        const newTrainer = await trainer.save();
        res.status(201).json(newTrainer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateTrainer = async (req, res) => {
    try {
        const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(trainer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteTrainer = async (req, res) => {
    try {
        await Trainer.findByIdAndDelete(req.params.id);
        res.json({ message: 'Trainer deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
