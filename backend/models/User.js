const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    zodiacSign: { type: String, default: 'Aries' },
    birthDate: { type: Date },
    preferences: {
        theme: { type: String, default: 'dark' },
        notifications: { type: Boolean, default: true }
    },
    savedHoroscopes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Horoscope' }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
