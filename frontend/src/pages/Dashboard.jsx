import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [recentSessions, setRecentSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [analyticsRes, historyRes] = await Promise.all([
                api.get('/analytics/performance'),
                api.get('/interview/history')
            ]);

            setStats(analyticsRes.data.stats);
            setRecentSessions(historyRes.data.sessions.slice(0, 5));
        } catch (error) {
            toast.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const practiceOptions = [
        {
            title: 'AI Interview Practice',
            description: 'Get personalized interview questions and detailed AI feedback',
            icon: '🤖',
            link: '/practice',
            gradient: 'from-blue-500 to-purple-600'
        },
        {
            title: 'Rapid Fire Mode',
            description: '5 quick questions with timer - test your speed and accuracy',
            icon: '⚡',
            link: '/rapid-fire',
            gradient: 'from-purple-500 to-pink-600'
        },
        {
            title: 'View Analytics',
            description: 'Track your progress and identify areas for improvement',
            icon: '📊',
            link: '/analytics',
            gradient: 'from-cyan-500 to-blue-600'
        },
        {
            title: 'Bookmarked Questions',
            description: 'Review your saved questions for focused practice',
            icon: '📚',
            link: '/bookmarks',
            gradient: 'from-green-500 to-teal-600'
        },
    ];

    if (loading) {
        return (
            <div className="min-h-screen p-6">
                <div className="max-w-7xl mx-auto">
                    <LoadingSkeleton type="card" count={3} />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Card glass={true} padding="p-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                                    Welcome back, {user?.name}! 👋
                                </h1>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Ready to level up your interview skills today?
                                </p>
                            </div>
                            <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full md:w-auto mt-6 md:mt-0">
                                <div className="text-center glass p-4 rounded-lg">
                                    <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                                        {user?.streak?.current || 0} 🔥
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">Day Streak</p>
                                </div>
                                <div className="text-center glass p-4 rounded-lg">
                                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                        {user?.xp || 0} XP
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">Total Points</p>
                                </div>
                                <div className="text-center glass p-4 rounded-lg">
                                    <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                                        Lvl {user?.level || 1}
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">Level</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* Stats Overview */}
                {stats && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <Card hover={false}>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                                    {stats.totalSessions}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Total Sessions</p>
                            </div>
                        </Card>
                        <Card hover={false}>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                    {stats.avgScore.toFixed(1)}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Avg Score</p>
                            </div>
                        </Card>
                        <Card hover={false}>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                                    {stats.bestScore.toFixed(1)}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Best Score</p>
                            </div>
                        </Card>
                        <Card hover={false}>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                                    {stats.recentImprovement > 0 ? '+' : ''}{stats.recentImprovement.toFixed(1)}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Improvement</p>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Practice Options */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-200">
                        Start Practicing
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {practiceOptions.map((option, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Link to={option.link}>
                                    <Card hover={true}>
                                        <div className={`w-12 h-12 bg-gradient-to-r ${option.gradient} rounded-lg flex items-center justify-center mb-4`}>
                                            <span className="text-2xl">{option.icon}</span>
                                        </div>
                                        <h3 className="text-lg font-bold mb-2 text-slate-800 dark:text-slate-200">
                                            {option.title}
                                        </h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            {option.description}
                                        </p>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Recent Practice History */}
                {recentSessions.length > 0 && (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                                Recent Practice Sessions
                            </h2>
                            <Link to="/analytics">
                                <Button variant="ghost" size="sm">View All</Button>
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {recentSessions.map((session, index) => (
                                <Card key={session._id} hover={false}>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                                                {session.role} - {session.interviewType}
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                                {session.experienceLevel} • {session.questions.length} questions
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                                                {session.overallScore.toFixed(1)}
                                            </p>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                                {new Date(session.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
