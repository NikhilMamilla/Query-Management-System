const User = require('../models/userModel');

exports.getProfile = async (req, res) => {
    try {
        const userId = req.userData.userId;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Remove password if it exists (for security)
        const { password, ...safeUser } = user;
        res.status(200).json({ success: true, user: safeUser });
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ message: 'Error fetching profile' });
    }
};
