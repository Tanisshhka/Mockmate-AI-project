require('dotenv').config({ path: './backend/.env' });
const mongoose = require('mongoose');
const User = require('./backend/models/User');

async function test() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected!');

        // Create a dummy user
        const dummyUser = await User.create({
            name: "Test Debugger",
            email: "testdebug" + Date.now() + "@test.com",
            password: "password123"
        });
        console.log('Created dummy user:', dummyUser._id);

        console.log('Fetching dummy user from DB...');
        const user = await User.findById(dummyUser._id);

        user.xp += 100;

        if (!user.streak) {
            user.streak = { current: 0, longest: 0, lastPracticeDate: null };
        }
        
        console.log('Attempting to save user with modified XP...');
        await user.save();
        console.log('SUCCESS! User saved without crashing.');

        // Clean up
        await User.deleteOne({ _id: dummyUser._id });
        process.exit(0);

    } catch (error) {
        console.error('ERROR ENCOUNTERED!');
        console.error(error);
        process.exit(1);
    }
}

test();
