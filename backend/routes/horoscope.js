const express = require('express');
const axios = require('axios');
const Horoscope = require('../models/Horoscope');

const router = express.Router();
const GROK_API_KEY = process.env.GROK_API_KEY;

// Get Daily Horoscope (Generates if not cached)
router.get('/daily/:sign', async (req, res) => {
    try {
        const { sign } = req.params;
        const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

        // Check if cached
        let horoscope = await Horoscope.findOne({ zodiacSign: sign, date, isPersonalized: false });
        if (horoscope) {
            return res.json(horoscope);
        }

        // Generate with Grok AI
        let generatedData;
        if (GROK_API_KEY && GROK_API_KEY !== 'mock_key') {
            const prompt = `Generate a daily horoscope for ${sign} on ${date}. 
            Return strictly a JSON object with the following fields: 
            zodiacSign, date, overall, love, career, health, finance, luckyNumber (number), luckyColor, mood.
            Do not include any markdown formatting, only the JSON block.`;

            const response = await axios.post('https://api.x.ai/v1/chat/completions', {
                messages: [{ role: 'system', content: prompt }],
                model: 'grok-beta',
                temperature: 0.7
            }, {
                headers: {
                    'Authorization': `Bearer ${GROK_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            });

            const content = response.data.choices[0].message.content;
            // Extract JSON
            const jsonText = content.replace(/```json|```/g, '').trim();
            generatedData = JSON.parse(jsonText);
        } else {
            // Mock Response
            generatedData = {
                zodiacSign: sign,
                date: date,
                overall: `Today is a great day for ${sign}. The universe is aligning in your favor.`,
                love: "Your emotional connection grows stronger today.",
                career: "A new work opportunity may appear.",
                health: "Focus on hydration and rest.",
                finance: "Avoid unnecessary expenses today.",
                luckyNumber: Math.floor(Math.random() * 10) + 1,
                luckyColor: "Gold",
                mood: "Energetic"
            };
        }

        horoscope = new Horoscope({
            ...generatedData,
            isPersonalized: false
        });
        await horoscope.save();
        res.json(horoscope);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
