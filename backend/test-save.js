require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function run() {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOne();
    if (!user) {
        console.log('No user found');
        return process.exit(0);
    }
    console.log('Found user:', user.email);
    console.log('Current user.streak:', JSON.stringify(user.streak));
    
    if (!user.streak) {
        user.streak = { current: 0, longest: 0, lastPracticeDate: null };
    }
    if (typeof user.xp !== 'number') user.xp = 0;
    
    if (user.streak && typeof user.streak.current !== 'number') user.streak.current = 0;
    if (user.streak && typeof user.streak.longest !== 'number') user.streak.longest = 0;

    user.xp += 50;
    
    try {
        await user.save();
        console.log('SAVE SUCCESSFUL!');
    } catch(err) {
        console.error('SAVE CRASHED:');
        console.error(err.message);
        if (err.errors) console.error(err.errors);
    }
    process.exit(0);
}
run();
