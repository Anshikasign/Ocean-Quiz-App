const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const User = require('../models/User');

// Render the quiz page for a specific genre
router.get('/quiz/:genre', (req, res) => {
    res.render('quiz', { genre: req.params.genre });
});

// API to fetch questions for the frontend
router.get('/api/questions/:genre', async (req, res) => {
    try {
        const questions = await Question.find({ genre: req.params.genre });
        res.json(questions);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch sea creatures!" });
    }
});

// POST route to update score (we'll call this when the quiz ends)
router.post('/api/save-score', async (req, res) => {
    const { username, score } = req.body;
    try {
        const user = await User.findOne({ username });
        if (user && score > user.highScore) {
            user.highScore = score;
            await user.save();
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false });
    }
});

// Leaderboard route
router.get('/leaderboard', async (req, res) => {
    const players = await User.find().sort({ highScore: -1 }).limit(10);
    res.render('leaderboard', { players });
});

module.exports = router;