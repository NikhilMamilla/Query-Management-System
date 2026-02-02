const Query = require('../models/queryModel');

exports.submitQuery = async (req, res) => {
    try {
        const { query_text } = req.body;
        const userId = req.userData.userId;

        if (!query_text || query_text.length < 10) {
            return res.status(400).json({ message: 'Query must be at least 10 characters long' });
        }

        const queryId = `QRY-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

        await Query.create({
            user_id: userId,
            query_text,
            query_id: queryId
        });

        res.status(201).json({
            success: true,
            message: 'Query submitted successfully',
            queryId
        });

    } catch (error) {
        console.error('Submit query error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getUserQueries = async (req, res) => {
    try {
        const userId = req.userData.userId;
        const queries = await Query.findByUserId(userId);
        const stats = await Query.getStatsByUserId(userId);

        // Ensure stats have defaults if no queries exist
        const safeStats = {
            total: stats.total || 0,
            pending: stats.pending || 0,
            resolved: stats.resolved || 0
        };

        res.status(200).json({
            success: true,
            queries,
            stats: safeStats
        });
    } catch (error) {
        console.error('Fetch queries error:', error);
        res.status(500).json({ message: 'Error fetching queries' });
    }
};
