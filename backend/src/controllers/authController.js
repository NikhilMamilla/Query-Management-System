const User = require('../models/userModel');
const OTP = require('../models/otpModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

exports.signup = async (req, res) => {
    try {
        const { full_name, age, gender, qualification, college_name, location, mobile_number, email } = req.body;

        // Check if user already exists
        const existingUser = await User.findByContact(email, mobile_number);
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email or mobile already exists' });
        }

        // Create inactive user
        const userId = await User.create({
            full_name, age, gender, qualification, college_name, location, mobile_number, email
        });

        // Generate Dual OTPs
        const emailOtp = generateOTP();
        const mobileOtp = generateOTP();
        const expiresAt = new Date(Date.now() + 60 * 1000);
        await OTP.create(userId, emailOtp, mobileOtp, expiresAt);

        console.log(`[SIGNUP OTP] User ${userId}: Email OTP=${emailOtp}, Mobile OTP=${mobileOtp}`);

        res.status(200).json({ success: true, message: 'Signup initiated. Dual OTPs sent.', userId });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { contact } = req.body; // email or mobile

        const user = await User.findByContact(contact, contact);
        if (!user) {
            return res.status(404).json({ message: 'User not found. Please sign up first.' });
        }

        // Generate Dual OTPs
        const emailOtp = generateOTP();
        const mobileOtp = generateOTP();
        const expiresAt = new Date(Date.now() + 60 * 1000);
        await OTP.create(user.id, emailOtp, mobileOtp, expiresAt);

        console.log(`[LOGIN OTP] User ${user.id}: Email OTP=${emailOtp}, Mobile OTP=${mobileOtp}`);

        res.status(200).json({ success: true, message: 'Login OTPs sent.', userId: user.id });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { userId, emailOtp, mobileOtp } = req.body;

        const otpRecord = await OTP.findByUserId(userId);
        if (!otpRecord) return res.status(400).json({ message: 'OTP not found or expired' });

        if (new Date() > new Date(otpRecord.expires_at)) {
            await OTP.deleteByUserId(userId);
            return res.status(400).json({ message: 'OTP expired' });
        }

        if (otpRecord.attempt_count >= 5) {
            await OTP.deleteByUserId(userId);
            return res.status(400).json({ message: 'Too many attempts' });
        }

        if (otpRecord.email_otp !== emailOtp || otpRecord.mobile_otp !== mobileOtp) {
            await OTP.incrementAttempts(userId);
            const msg = otpRecord.email_otp !== emailOtp ? 'Invalid Email OTP' : 'Invalid Mobile OTP';
            return res.status(400).json({ message: msg });
        }

        // Success - Activate user if inactive
        const user = await User.findById(userId);
        if (user.status === 'inactive') {
            await User.activate(userId);
        }

        // Issue JWT
        const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '24h' });

        await OTP.deleteByUserId(userId);

        res.status(200).json({
            success: true,
            message: 'Verification successful',
            token,
            user: { id: user.id, full_name: user.full_name, email: user.email }
        });
    } catch (error) {
        console.error('Verify error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.resendOTP = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) return res.status(400).json({ message: 'User ID is required' });

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Generate Dual OTPs
        const emailOtp = generateOTP();
        const mobileOtp = generateOTP();
        const expiresAt = new Date(Date.now() + 60 * 1000); // 1 minute expiry
        await OTP.create(userId, emailOtp, mobileOtp, expiresAt);

        console.log(`[RESEND OTP] User ${userId}: Email OTP=${emailOtp}, Mobile OTP=${mobileOtp}`);

        res.status(200).json({ success: true, message: 'OTPs resent.' });
    } catch (error) {
        console.error('Resend OTP error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
