import asyncHandler from 'express-async-handler';
import Performance from '../models/Performance.js';

// @desc    Add a daily performance log
// @route   POST /api/performance
// @access  Private
const addPerformance = asyncHandler(async (req, res) => {
    const { date, aiScore, trainingLoad, injuryRisk } = req.body;

    if (!aiScore || !trainingLoad) {
        res.status(400);
        throw new Error('Please include aiScore and trainingLoad');
    }

    const performance = await Performance.create({
        user: req.user._id,
        date: date || Date.now(),
        aiScore,
        trainingLoad,
        injuryRisk: injuryRisk || 'Low',
    });

    res.status(201).json(performance);
});

// @desc    Get weekly performance data for dashboard chart
// @route   GET /api/performance/:userId
// @access  Private
const getPerformance = asyncHandler(async (req, res) => {
    // Basic implementation: fetch last 7 entries
    const performances = await Performance.find({ user: req.params.userId })
        .sort({ date: -1 })
        .limit(7);

    // Frontend expects: { day: 'Mon', score: 65, load: 400 }
    // Sort chronologically for the chart
    const sorted = performances.sort((a, b) => new Date(a.date) - new Date(b.date));

    const weeklyData = sorted.map((p) => {
        const dateObj = new Date(p.date);
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        
        return {
            id: p._id,
            day: dayNames[dateObj.getDay()],
            score: p.aiScore,
            load: p.trainingLoad,
        };
    });

    res.status(200).json(weeklyData);
});

// @desc    Get the latest summary context for Dashboard widgets
// @route   GET /api/performance/summary/:userId
// @access  Private
const getPerformanceSummary = asyncHandler(async (req, res) => {
    const latest = await Performance.findOne({ user: req.params.userId })
        .sort({ date: -1 });

    if (latest) {
        res.status(200).json({
            aiScore: latest.aiScore,
            trainingLoad: latest.trainingLoad,
            injuryRisk: latest.injuryRisk,
            lastUpdated: latest.date,
        });
    } else {
        res.status(404);
        throw new Error('No performance data found for this user');
    }
});

export { addPerformance, getPerformance, getPerformanceSummary };
