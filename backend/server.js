const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// We will create these shortly
const authRoutes = require('./routes/auth');
const horoscopeRoutes = require('./routes/horoscope');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/horoscope', horoscopeRoutes);

app.get('/', (req, res) => {
    res.send('Daily Horoscope AI Backend Running');
});

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/horoscope-ai';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error. (Is mongod running locally?) ', err.message));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
