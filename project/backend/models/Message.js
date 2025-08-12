const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    username: String,
    text: String,
    timestamp: {
        type: Date,
        default: Date.now,
        expires: 21600 // 6 hours in seconds
    }
});

module.exports = mongoose.model('Message', messageSchema);
