const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// GET Signup Page
router.get('/signup', (req, res) => res.render('signup'));

// POST Signup Logic
router.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword });
        await newUser.save();
        res.redirect('/login');
    } catch (err) {
        res.status(500).send("Error creating account. Name might be taken!");
    }
});

// GET Login Page
router.get('/login', (req, res) => res.render('login'));

// POST Login Logic
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user && await bcrypt.compare(password, user.password)) {
        res.redirect('/dashboard');
        // if (user && await bcrypt.compare(password, user.password)) {
        //     res.render('dashboard', { username: user.username }); // Go to genres!
        // }
    } else {
        res.send("Invalid credentials. The sharks got your password!");
    }
});

router.get('/dashboard', async (req, res) => {
    try {
        // Fetch all users and sort by highScore (descending)
        const allUsers = await User.find().sort({ highScore: -1 }).limit(10);
        
        // Pass the users list to the dashboard
        res.render('dashboard', { 
            username: "Explorer", 
            leaderboard: allUsers 
        });
    } catch (err) {
        res.status(500).send("The sea is too murky to see scores right now.");
    }
});

module.exports = router;

