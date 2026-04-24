const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const authRoutes = require('./routes/auth');
const quizRoutes = require('./routes/quiz');

dotenv.config();
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true })); // To read form data
app.use(express.json()); 
app.use(express.static('public'));
app.use('/', authRoutes);
app.use('/', quizRoutes);
app.set('view engine', 'ejs');

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Successfully connected to the Deep Sea Database! 🐙'))
    .catch(err => console.error('Connection error:', err));

// Routes
app.get('/', (req, res) => {
    res.render('index'); // We will create this file next!
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Submarine diving at http://localhost:${PORT}`);
});