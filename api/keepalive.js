const connectDB = require('../backend/config/db');
const mongoose = require('mongoose');

module.exports = async (req, res) => {
    try {
        await connectDB();

        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.db.command({ ping: 1 });
        }

        res.status(200).json({
            status: 'ok',
            message: 'MongoDB is alive',
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('Keepalive ping failed:', error.message);
        res.status(500).json({
            status: 'error',
            message: error.message,
            timestamp: new Date().toISOString(),
        });
    }
};
