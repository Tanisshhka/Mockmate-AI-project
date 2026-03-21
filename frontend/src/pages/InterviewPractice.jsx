import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const InterviewPractice = () => {
    const [step, setStep] = useState('setup'); // setup, practice, feedback
    const [config, setConfig] = useState({
        role: '',
        experienceLevel: '',
        interviewType: '',
    });
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [evaluation, setEvaluation] = useState(null);
    const [sessionData, setSessionData] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();

    const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack', 'DSA', 'HR', 'DevOps', 'Mobile Developer'];
    const experienceLevels = ['Fresher', '1-2 years', '3+ years'];
    const interviewTypes = ['Technical', 'HR', 'Behavioral'];

    const handleStartPractice = async () => {
        if (!config.role || !config.experienceLevel || !config.interviewType) {
            toast.error('Please select all options');
            return;
        }

        setLoading(true);
        try {
            const response = await api.post('/interview/generate-questions', {
                ...config,
                count: 5
            });
            setQuestions(response.data.questions);
            setStep('practice');
            toast.success('Questions generated! Let\'s begin 🚀');
        } catch (error) {
            toast.error('Failed to generate questions');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitAnswer = async () => {
        if (!answer.trim()) {
            toast.error('Please provide an answer');
            return;
        }

        setLoading(true);
        try {
            const response = await api.post('/interview/evaluate-answer', {
                question: questions[currentQuestionIndex].question,
                answer,
                role: config.role,
                experienceLevel: config.experienceLevel
            });

            const newEvaluation = response.data.evaluation;
            setEvaluation(newEvaluation);

            // Save to session data
            const questionData = {
                question: questions[currentQuestionIndex].question,
                userAnswer: answer,
                aiEvaluation: newEvaluation,
                answeredAt: new Date()
            };
            setSessionData([...sessionData, questionData]);
            setStep('feedback');
        } catch (error) {
            toast.error('Failed to evaluate answer');
        } finally {
            setLoading(false);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setAnswer('');
            setEvaluation(null);
            setStep('practice');
        } else {
            handleFinishSession();
        }
    };

    const handleFinishSession = async () => {
        setLoading(true);
        try {
            const response = await api.post('/interview/save-session', {
                ...config,
                questions: sessionData,
                duration: 0
            });

            toast.success('Session Completed! 🎉');
            
            if (user && response.data.newXP !== undefined) {
                updateUser({ 
                    ...user, 
                    xp: response.data.newXP, 
                    streak: response.data.streak 
                });
            }
            
            setStep('summary'); // Show summary screen
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || error.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-4xl mx-auto">
                <AnimatePresence mode="wait">
                    {step === 'setup' && (
                        <motion.div
                            key="setup"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card padding="p-8">
                                <h1 className="text-3xl font-bold gradient-text mb-6">Configure Your Interview</h1>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                            Select Role
                                        </label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                            {roles.map((role) => (
                                                <button
                                                    key={role}
                                                    onClick={() => setConfig({ ...config, role })}
                                                    className={`p-4 rounded-lg border-2 transition-smooth ${config.role === role
                                                        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                                                        : 'border-slate-300 dark:border-slate-600 hover:border-primary-400'
                                                        }`}
                                                >
                                                    <p className="font-semibold text-slate-800 dark:text-slate-200">{role}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                            Experience Level
                                        </label>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            {experienceLevels.map((level) => (
                                                <button
                                                    key={level}
                                                    onClick={() => setConfig({ ...config, experienceLevel: level })}
                                                    className={`p-4 rounded-lg border-2 transition-smooth ${config.experienceLevel === level
                                                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                                                        : 'border-slate-300 dark:border-slate-600 hover:border-purple-400'
                                                        }`}
                                                >
                                                    <p className="font-semibold text-slate-800 dark:text-slate-200">{level}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                            Interview Type
                                        </label>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            {interviewTypes.map((type) => (
                                                <button
                                                    key={type}
                                                    onClick={() => setConfig({ ...config, interviewType: type })}
                                                    className={`p-4 rounded-lg border-2 transition-smooth ${config.interviewType === type
                                                        ? 'border-cyan-600 bg-cyan-50 dark:bg-cyan-900/20'
                                                        : 'border-slate-300 dark:border-slate-600 hover:border-cyan-400'
                                                        }`}
                                                >
                                                    <p className="font-semibold text-slate-800 dark:text-slate-200">{type}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <Button onClick={handleStartPractice} variant="primary" size="lg" fullWidth disabled={loading}>
                                        {loading ? 'Generating Questions...' : 'Start Practice'}
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {step === 'practice' && (
                        <motion.div
                            key="practice"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card padding="p-8">
                                <div className="mb-6">
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                        Question {currentQuestionIndex + 1} of {questions.length}
                                    </p>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-primary-600 to-purple-600 h-2 rounded-full transition-all"
                                            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6">
                                    {questions[currentQuestionIndex]?.question}
                                </h2>

                                <textarea
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    placeholder="Type your answer here..."
                                    rows={10}
                                    className="w-full px-4 py-3 rounded-lg glass border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-smooth text-slate-800 dark:text-slate-200 resize-none"
                                />

                                <div className="mt-6 flex gap-4">
                                    <Button onClick={handleSubmitAnswer} variant="primary" size="lg" fullWidth disabled={loading}>
                                        {loading ? 'Evaluating...' : 'Submit Answer'}
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {step === 'feedback' && evaluation && (
                        <motion.div
                            key="feedback"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card padding="p-8">
                                <h2 className="text-3xl font-bold gradient-text mb-6">AI Feedback</h2>

                                <div className="space-y-6">
                                    <div className="text-center glass p-6 rounded-xl">
                                        <p className="text-5xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                                            {evaluation.score}/10
                                        </p>
                                        <p className="text-slate-600 dark:text-slate-400">Your Score</p>
                                    </div>

                                    <div className="glass p-6 rounded-xl">
                                        <h3 className="text-lg font-bold text-green-600 dark:text-green-400 mb-3">✅ Strengths</h3>
                                        <ul className="space-y-2">
                                            {evaluation.strengths.map((strength, index) => (
                                                <li key={index} className="text-slate-700 dark:text-slate-300">• {strength}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="glass p-6 rounded-xl">
                                        <h3 className="text-lg font-bold text-red-600 dark:text-red-400 mb-3">⚠️ Areas to Improve</h3>
                                        <ul className="space-y-2">
                                            {evaluation.weaknesses.map((weakness, index) => (
                                                <li key={index} className="text-slate-700 dark:text-slate-300">• {weakness}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="glass p-6 rounded-xl">
                                        <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-3">💡 Suggested Answer</h3>
                                        <p className="text-slate-700 dark:text-slate-300">{evaluation.suggestedAnswer}</p>
                                    </div>

                                    <div className="glass p-4 rounded-xl text-center">
                                        <p className="text-sm text-slate-600 dark:text-slate-400">Confidence Level</p>
                                        <p className="text-xl font-bold text-purple-600 dark:text-purple-400">{evaluation.confidenceLevel}</p>
                                    </div>

                                    <Button onClick={handleNextQuestion} variant="primary" size="lg" fullWidth>
                                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Session'}
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {step === 'summary' && (
                        <motion.div
                            key="summary"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card padding="p-8">
                                <h2 className="text-3xl font-bold gradient-text mb-6 text-center">Session Completed! 🎉</h2>

                                <div className="space-y-8">
                                    <div className="text-center">
                                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-2">Great job completing the practice!</p>
                                    </div>

                                    <div className="glass p-6 rounded-xl">
                                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">🚀 Areas to Improve</h3>
                                        {sessionData.flatMap(q => q.aiEvaluation.weaknesses).length > 0 ? (
                                            <ul className="space-y-2">
                                                {[...new Set(sessionData.flatMap(q => q.aiEvaluation.weaknesses))].slice(0, 5).map((weakness, index) => (
                                                    <li key={index} className="flex items-start text-slate-700 dark:text-slate-300">
                                                        <span className="mr-2 text-red-500">•</span>
                                                        {weakness}
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-green-600 dark:text-green-400">You did excellent! No major weaknesses detected.</p>
                                        )}
                                    </div>

                                    <Button onClick={() => navigate('/dashboard')} variant="primary" size="lg" fullWidth>
                                        Back to Dashboard
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {loading && (
                    <div className="mt-6">
                        <LoadingSkeleton type="card" count={1} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default InterviewPractice;
