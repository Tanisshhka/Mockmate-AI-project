const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const InterviewSession = require('../models/InterviewSession');
const Bookmark = require('../models/Bookmark');
const User = require('../models/User');
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// @route   POST /api/interview/generate-questions
// @desc    Generate AI interview questions
// @access  Private
router.post('/generate-questions', protect, async (req, res) => {
    try {
        const { role, experienceLevel, interviewType, count = 5 } = req.body;

        // Check if API key is configured
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
            console.log('Using Mock AI for questions');
            const mockQuestions = generateMockQuestions(role, experienceLevel, interviewType, count);
            return res.json({ questions: mockQuestions });
        }

        const prompt = `Generate ${count} ${interviewType} interview questions for a ${role} position with ${experienceLevel} experience level. 
    
    Return ONLY a JSON array of questions in this exact format:
    [
      {"question": "question text here"},
      {"question": "question text here"}
    ]
    
    Make the questions realistic, relevant, and appropriate for the experience level.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are an expert technical interviewer. Generate realistic interview questions based on the given criteria. Return only valid JSON."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.8,
            max_tokens: 1000
        });

        const questionsText = completion.choices[0].message.content.trim();
        const questions = JSON.parse(questionsText);

        res.json({ questions });
    } catch (error) {
        console.error('Error generating questions:', error);
        // Fallback to mock data on error
        const mockQuestions = generateMockQuestions(req.body.role, req.body.experienceLevel, req.body.interviewType, req.body.count || 5);
        res.json({ questions: mockQuestions });
    }
});

// @route   POST /api/interview/evaluate-answer
// @desc    Evaluate user's answer with AI
// @access  Private
router.post('/evaluate-answer', protect, async (req, res) => {
    try {
        const { question, answer, role, experienceLevel } = req.body;

        // Check if API key is configured
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
            console.log('Using Mock AI for evaluation');
            const mockEvaluation = generateMockEvaluation(question, answer, role);
            return res.json({ evaluation: mockEvaluation });
        }

        const prompt = `You are a strict, expert technical interviewer evaluating a candidate's answer.
    
    Question: ${question}
    Candidate's Answer: ${answer}
    Role: ${role}
    Experience Level: ${experienceLevel}
    
    CRITICAL INSTRUCTIONS:
    1. If the candidate's answer is gibberish (e.g., "asdf", "anything"), extremely short (under 5 words), irrelevant to the question, or dodges the question, you MUST give a score of 1 or 2 and explicitly state that the answer was invalid or irrelevant in the weaknesses.
    2. Only award scores above 5 if the answer actually demonstrates correct knowledge relevant to the question.
    
    Evaluate this answer and provide feedback in the following JSON format:
    {
      "score": <number from 1-10>,
      "strengths": ["strength 1", "strength 2"],
      "weaknesses": ["weakness 1", "weakness 2"],
      "suggestedAnswer": "A better way to answer this would be...",
      "confidenceLevel": "Low/Medium/High"
    }
    
    Be objective and strict in your evaluation.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are an expert interviewer providing constructive feedback. Return only valid JSON."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 800
        });

        const evaluationText = completion.choices[0].message.content.trim();
        const evaluation = JSON.parse(evaluationText);

        res.json({ evaluation });
    } catch (error) {
        console.error('Error evaluating answer:', error);
        // Fallback to mock evaluation
        const mockEvaluation = generateMockEvaluation(req.body.question, req.body.answer, req.body.role);
        res.json({ evaluation: mockEvaluation });
    }
});

// Helper function for mock questions
function generateMockQuestions(role, experience, type, count) {
    const questions = [];
    const topics = {
        'Frontend Developer': ['React', 'CSS', 'JavaScript', 'State Management', 'Performance'],
        'Backend Developer': ['Node.js', 'Databases', 'API Design', 'Security', 'Scalability'],
        'Full Stack Developer': ['System Design', 'API Integration', 'DevOps', 'Frontend Arch', 'Backend patterns']
    };

    const roleTopics = topics[role] || ['General Programming', 'Problem Solving', 'Soft Skills', 'Experience', 'Projects'];

    for (let i = 0; i < count; i++) {
        const topic = roleTopics[i % roleTopics.length];
        questions.push({
            question: `[Mock] This is a simulated ${type} question about ${topic} for a ${experience} ${role}. Please describe your experience with this topic.`
        });
    }

    return questions;
}

// Helper function for mock evaluation
function generateMockEvaluation(question, answer, role) {
    const wordCount = answer.trim().split(/\s+/).length;
    let score = 5; // Base score
    let feedback = "Good effort!";
    const strengths = ["Clear communication"];
    const weaknesses = [];

    // Length-based scoring
    if (wordCount < 10) {
        score -= 2;
        feedback = "Your answer is too brief. Elaborate with more details.";
        weaknesses.push("Answer is too short");
    } else if (wordCount > 30) {
        score += 2;
        strengths.push("Detailed explanation");
    }

    // Role-specific keyword checking
    const keywords = {
        'Frontend Developer': ['react', 'component', 'state', 'props', 'css', 'dom', 'hook'],
        'Backend Developer': ['node', 'database', 'api', 'server', 'async', 'model'],
        'Full Stack': ['full stack', 'database', 'frontend', 'backend', 'api']
    };

    const roleKeywords = keywords[role] || [];
    const lowerAnswer = answer.toLowerCase();
    const foundKeywords = roleKeywords.filter(k => lowerAnswer.includes(k));

    if (foundKeywords.length > 0) {
        score += Math.min(foundKeywords.length, 3); // Max +3 for keywords
        strengths.push(`Used relevant terms: ${foundKeywords.join(', ')}`);
    } else {
        weaknesses.push("Could use more technical terminology");
    }

    // Random variation to make it feel less robotic
    score += Math.floor(Math.random() * 2); // Add 0 or 1
    score = Math.min(10, Math.max(1, score)); // Clamp between 1 and 10

    // Provide specific weakness if score is low
    if (score < 6) {
        weaknesses.push("Needs more depth");
        weaknesses.push("Provide examples");
    }

    return {
        score: score,
        strengths: strengths.slice(0, 3), // Limit to top 3
        weaknesses: weaknesses.slice(0, 3) || ["Practice more on this topic"],
        suggestedAnswer: "A strong answer would include specific examples from your past projects and mention industry best practices relevant to " + role + ".",
        confidenceLevel: score > 7 ? "High" : "Medium"
    };
}

// @route   POST /api/interview/save-session
// @desc    Save interview session
// @access  Private
router.post('/save-session', protect, async (req, res) => {
    try {
        const { role, experienceLevel, interviewType, questions, duration } = req.body;

        // Calculate overall score
        const scores = questions.map(q => q.aiEvaluation?.score || 0);
        const overallScore = scores.length > 0
            ? scores.reduce((a, b) => a + b, 0) / scores.length
            : 0;

        // Aggregate areas for improvement
        const allWeaknesses = questions.flatMap(q => q.aiEvaluation?.weaknesses || []);
        // Get unique weaknesses (simple de-duplication)
        const uniqueWeaknesses = [...new Set(allWeaknesses)].slice(0, 5); // Top 5 unique areas

        const session = await InterviewSession.create({
            user: req.user._id,
            role,
            experienceLevel,
            interviewType,
            questions,
            overallScore: Math.round(overallScore * 10) / 10,
            areasForImprovement: uniqueWeaknesses,
            duration,
            completedAt: new Date()
        });

        // Update user XP and streak
        const xpGained = Math.round(overallScore * 10);
        const user = await User.findById(req.user._id);

        if (!user.streak) {
            user.streak = { current: 0, longest: 0, lastPracticeDate: null };
        }
        if (typeof user.xp !== 'number') {
            user.xp = 0;
        }

        user.xp += xpGained;

        // Update streak
        const today = new Date().setHours(0, 0, 0, 0);
        const lastPractice = user.streak.lastPracticeDate
            ? new Date(user.streak.lastPracticeDate).setHours(0, 0, 0, 0)
            : null;

        if (!lastPractice || today > lastPractice) {
            const daysDiff = lastPractice ? (today - lastPractice) / (1000 * 60 * 60 * 24) : 0;

            if (daysDiff === 1) {
                user.streak.current += 1;
            } else if (daysDiff > 1) {
                user.streak.current = 1;
            }

            if (user.streak.current > user.streak.longest) {
                user.streak.longest = user.streak.current;
            }

            user.streak.lastPracticeDate = new Date();
        }

        await user.save();

        res.status(201).json({
            session,
            xpGained,
            newXP: user.xp,
            streak: user.streak
        });
    } catch (error) {
        console.error('Error saving session:', error);
        console.error('Request Body:', JSON.stringify(req.body, null, 2)); // Log the payload
        res.status(500).json({ message: 'Error saving session', error: error.message, details: error.errors });
    }
});

// @route   GET /api/interview/history
// @desc    Get user's interview history
// @access  Private
router.get('/history', protect, async (req, res) => {
    try {
        const sessions = await InterviewSession.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(20);

        res.json({ sessions });
    } catch (error) {
        console.error('Error fetching history:', error);
        res.status(500).json({ message: 'Error fetching history' });
    }
});

// @route   POST /api/interview/bookmark
// @desc    Bookmark a question
// @access  Private
router.post('/bookmark', protect, async (req, res) => {
    try {
        const { question, category, role, difficulty, notes } = req.body;

        const bookmark = await Bookmark.create({
            user: req.user._id,
            question,
            category,
            role,
            difficulty,
            notes
        });

        res.status(201).json({ bookmark });
    } catch (error) {
        console.error('Error bookmarking question:', error);
        res.status(500).json({ message: 'Error bookmarking question' });
    }
});

// @route   GET /api/interview/bookmarks
// @desc    Get user's bookmarked questions
// @access  Private
router.get('/bookmarks', protect, async (req, res) => {
    try {
        const bookmarks = await Bookmark.find({ user: req.user._id })
            .sort({ createdAt: -1 });

        res.json({ bookmarks });
    } catch (error) {
        console.error('Error fetching bookmarks:', error);
        res.status(500).json({ message: 'Error fetching bookmarks' });
    }
});

// @route   DELETE /api/interview/bookmark/:id
// @desc    Delete a bookmark
// @access  Private
router.delete('/bookmark/:id', protect, async (req, res) => {
    try {
        const bookmark = await Bookmark.findById(req.params.id);

        if (!bookmark) {
            return res.status(404).json({ message: 'Bookmark not found' });
        }

        if (bookmark.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await bookmark.deleteOne();
        res.json({ message: 'Bookmark deleted' });
    } catch (error) {
        console.error('Error deleting bookmark:', error);
        res.status(500).json({ message: 'Error deleting bookmark' });
    }
});

module.exports = router;
