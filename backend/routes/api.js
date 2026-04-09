const express = require('express');
const router = express.Router();
const Content = require('../models/Content');
const Message = require('../models/Message');

// --- Content Routes ---

// Get all content
router.get('/content', async (req, res) => {
    try {
        const content = await Content.findOne().sort({ createdAt: -1 });
        if (!content) {
            // If no content in DB, try to fall back to static data
            throw new Error('No content in DB');
        }
        res.json(content);
    } catch (err) {
        console.warn('⚠️ Database query failed or empty. Falling back to static data.json');
        try {
            const fs = require('fs');
            const path = require('path');
            const dataPath = path.join(__dirname, '../../frontend/public/data.json');
            if (fs.existsSync(dataPath)) {
                const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
                return res.json(data);
            }
            res.status(500).json({ message: 'Both DB and static data unavailable' });
        } catch (staticErr) {
            res.status(500).json({ message: err.message });
        }
    }
});

// Update content
router.post('/content', async (req, res) => {
    try {
        const existingContent = await Content.findOne().sort({ createdAt: -1 });
        if (existingContent) {
            // Update existing
            Object.assign(existingContent, req.body);
            const updated = await existingContent.save();
            return res.json(updated);
        } else {
            // Create new
            const newContent = new Content(req.body);
            const saved = await newContent.save();
            return res.status(201).json(saved);
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// --- Message Routes ---

// Submit a message
router.post('/messages', async (req, res) => {
    try {
        const newMessage = new Message(req.body);
        const saved = await newMessage.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get all messages (Admin only - simplification)
router.get('/messages', async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
