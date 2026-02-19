import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import Card from '../components/Card';
import LoadingSkeleton from '../components/LoadingSkeleton';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Analytics = () => {
    const [analyticsData, setAnalyticsData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const response = await api.get('/analytics/performance');
            setAnalyticsData(response.data);
        } catch (error) {
            toast.error('Failed to load analytics');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen p-6">
                <div className="max-w-7xl mx-auto">
                    <LoadingSkeleton type="card" count={3} />
                </div>
            </div>
        );
    }

    if (!analyticsData) {
        return (
            <div className="min-h-screen p-6 flex items-center justify-center">
                <Card>
                    <p className="text-center text-slate-600 dark:text-slate-400">No analytics data available yet. Start practicing to see your progress!</p>
                </Card>
            </div>
        );
    }

    // Prepare data for charts
    const performanceChartData = analyticsData.performanceData.map((item, index) => ({
        name: `Session ${index + 1}`,
        score: item.score,
        date: new Date(item.date).toLocaleDateString()
    }));

    const skillRadarData = Object.entries(analyticsData.skillBreakdown).map(([skill, data]) => ({
        skill: skill.length > 15 ? skill.substring(0, 15) + '...' : skill,
        score: data.avgScore
    }));

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">Performance Analytics</h1>
                    <p className="text-slate-600 dark:text-slate-400">Track your progress and identify areas for improvement</p>
                </motion.div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card hover={false}>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                                {analyticsData.stats.totalSessions}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Total Sessions</p>
                        </div>
                    </Card>
                    <Card hover={false}>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                {analyticsData.stats.avgScore.toFixed(1)}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Average Score</p>
                        </div>
                    </Card>
                    <Card hover={false}>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                                {analyticsData.stats.bestScore.toFixed(1)}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Best Score</p>
                        </div>
                    </Card>
                    <Card hover={false}>
                        <div className="text-center">
                            <p className={`text-3xl font-bold ${analyticsData.stats.recentImprovement >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {analyticsData.stats.recentImprovement > 0 ? '+' : ''}{analyticsData.stats.recentImprovement.toFixed(1)}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Recent Improvement</p>
                        </div>
                    </Card>
                </div>

                {/* Performance Over Time */}
                {performanceChartData.length > 0 && (
                    <Card padding="p-6">
                        <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-200">Performance Over Time</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={performanceChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#64748b" />
                                <YAxis stroke="#64748b" domain={[0, 10]} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', r: 5 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                )}

                {/* Skill Breakdown */}
                {skillRadarData.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card padding="p-6">
                            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-200">Skill Breakdown</h2>
                            <ResponsiveContainer width="100%" height={300}>
                                <RadarChart data={skillRadarData}>
                                    <PolarGrid stroke="#334155" />
                                    <PolarAngleAxis dataKey="skill" stroke="#64748b" />
                                    <PolarRadiusAxis domain={[0, 10]} stroke="#64748b" />
                                    <Radar name="Score" dataKey="score" stroke="#9333ea" fill="#9333ea" fillOpacity={0.6} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </Card>

                        <Card padding="p-6">
                            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-200">Skill Details</h2>
                            <div className="space-y-4">
                                {Object.entries(analyticsData.skillBreakdown).map(([skill, data]) => (
                                    <div key={skill} className="glass p-4 rounded-lg">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className="font-semibold text-slate-800 dark:text-slate-200">{skill}</h3>
                                            <span className="text-primary-600 dark:text-primary-400 font-bold">{data.avgScore.toFixed(1)}</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-primary-600 to-purple-600 h-2 rounded-full"
                                                style={{ width: `${(data.avgScore / 10) * 100}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{data.count} sessions</p>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                )}

                {/* Weak Areas */}
                {analyticsData.weakAreas.length > 0 && (
                    <Card padding="p-6">
                        <h2 className="text-2xl font-bold mb-6 text-red-600 dark:text-red-400">Areas to Improve</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {analyticsData.weakAreas.map((area) => (
                                <div key={area.skill} className="glass p-4 rounded-lg border-l-4 border-red-500">
                                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">{area.skill}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Avg Score: <span className="font-bold text-red-600 dark:text-red-400">{area.avgScore.toFixed(1)}</span>
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{area.sessionsCount} sessions</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Analytics;
