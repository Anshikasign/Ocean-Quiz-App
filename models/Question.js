const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    genre: String, // e.g., 'sharks'
    text: String,
    options: [String],
    correctAnswer: Number, // Index of the correct option (0-3)
});

module.exports = mongoose.model('Question', questionSchema);