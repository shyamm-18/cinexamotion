require('dotenv').config();
const mongoose = require('mongoose');
const Content = require('./models/Content');
const fs = require('fs');
const path = require('path');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cinexamotion';

const seedData = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB for seeding');

        const dataPath = path.join(__dirname, '..', 'public', 'data.json');
        const rawData = fs.readFileSync(dataPath, 'utf8');
        const jsonData = JSON.parse(rawData);

        // Clear existing content
        await Content.deleteMany({});
        console.log('🗑️ Existing content cleared');

        // Insert new content
        const newContent = new Content(jsonData);
        await newContent.save();
        console.log('🌱 Database seeded successfully from data.json');

        process.exit(0);
    } catch (err) {
        console.error('❌ Error during seeding:', err);
        process.exit(1);
    }
};

seedData();
