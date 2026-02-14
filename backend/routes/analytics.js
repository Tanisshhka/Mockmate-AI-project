const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const InterviewSession = require('../models/InterviewSession');
const User = require('../models/User');

// @route   GET /api/analytics/performance
// @desc    Get user's performance analytics
// @access  Private
router.get('/performance', protect, async (req, res) => {
    try {
        const sessions = await InterviewSession.find({ user: req.user._id })
            .sort({ createdAt: 1 });

        // Performance over time
        const performanceData = sessions.map(session => ({
            date: session.createdAt,
            score: session.overallScore,
            type: session.interviewType,
            role: session.role
        }));

        // Skill breakdown
        const skillBreakdown = {};
        sessions.forEach(session => {
            if (!skillBreakdown[session.role]) {
                skillBreakdown[session.role] = {
                    count: 0,
                    totalScore: 0,
                    avgScore: 0
                };
            }
            skillBreakdown[session.role].count += 1;
            skillBreakdown[session.role].totalScore += session.overallScore;
        });

        Object.keys(skillBreakdown).forEach(skill => {
            skillBreakdown[skill].avgScore =
                Math.round((skillBreakdown[skill].totalScore / skillBreakdown[skill].count) * 10) / 10;
        });

        // Weak areas (skills with avg score < 6)
        const weakAreas = Object.entries(skillBreakdown)
            .filter(([_, data]) => data.avgScore < 6)
            .map(([skill, data]) => ({
                skill,
                avgScore: data.avgScore,
                sessionsCount: data.count
            }));

        // Overall stats
        const totalSessions = sessions.length;
        const avgScore = sessions.length > 0
            ? Math.round((sessions.reduce((sum, s) => sum + s.overallScore, 0) / sessions.length) * 10) / 10
            : 0;

        res.json({
            performanceData,
            skillBreakdown,
            weakAreas,
            stats: {
                totalSessions,
                avgScore,
                bestScore: sessions.length > 0 ? Math.max(...sessions.map(s => s.overallScore)) : 0,
                recentImprovement: calculateImprovement(sessions)
            }
        });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({ message: 'Error fetching analytics' });
    }
});

// @route   GET /api/analytics/streak
// @desc    Get user's streak data
// @access  Private
router.get('/streak', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json({ streak: user.streak });
    } catch (error) {
        console.error('Error fetching streak:', error);
        res.status(500).json({ message: 'Error fetching streak' });
    }
});

// Helper function to calculate improvement
function calculateImprovement(sessions) {
    if (sessions.length < 2) return 0;

    const recent = sessions.slice(-5);
    const older = sessions.slice(0, Math.min(5, sessions.length - 5));

    if (older.length === 0) return 0;

    const recentAvg = recent.reduce((sum, s) => sum + s.overallScore, 0) / recent.length;
    const olderAvg = older.reduce((sum, s) => sum + s.overallScore, 0) / older.length;

    return Math.round((recentAvg - olderAvg) * 10) / 10;
}

module.exports = router;
