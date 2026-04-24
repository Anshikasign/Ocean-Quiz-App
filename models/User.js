const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    highScore: { type: Number, default: 0 },
    favoriteCreature: { type: String, default: 'Fish' } // Just for fun/theme!
});

module.exports = mongoose.model('User', userSchema);