const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: String,
    userAnswer: String,
    aiEvaluation: {
        score: Number,
        strengths: [String],
        weaknesses: [String],
        suggestedAnswer: String,
        confidenceLevel: String
    },
    timeSpent: Number,
    answeredAt: Date
});

const interviewSessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ['Frontend Developer', 'Backend Developer', 'Full Stack', 'DSA', 'HR', 'DevOps', 'Mobile Developer', 'Other']
    },
    experienceLevel: {
        type: String,
        required: true,
        enum: ['Fresher', '1-2 years', '3+ years']
    },
    interviewType: {
        type: String,
        required: true,
        enum: ['Technical', 'HR', 'Behavioral', 'Rapid Fire']
    },
    questions: [questionSchema],
    overallScore: {
        type: Number,
        default: 0
    },
    areasForImprovement: [String],
    duration: Number,
    completedAt: Date,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
