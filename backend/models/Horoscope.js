const mongoose = require('mongoose');

const horoscopeSchema = new mongoose.Schema({
    zodiacSign: { type: String, required: true },
    date: { type: String, required: true }, // Format YYYY-MM-DD
    overall: { type: String },
    love: { type: String },
    career: { type: String },
    health: { type: String },
    finance: { type: String },
    luckyNumber: { type: Number },
    luckyColor: { type: String },
    mood: { type: String },
    isPersonalized: { type: Boolean, default: false },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Only if personalized
}, { timestamps: true });

module.exports = mongoose.model('Horoscope', horoscopeSchema);
