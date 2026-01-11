const mongoose = require('mongoose');
require('dotenv').config();
const Schedule = require('./models/Schedule');

const checkSchedules = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gym-management-system');
        console.log('Connected to MongoDB');

        const schedules = await Schedule.find({});
        console.log(`Total Schedules: ${schedules.length}`);
        schedules.forEach(s => console.log(`- ${s.day} (ID: ${s._id})`));

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkSchedules();
