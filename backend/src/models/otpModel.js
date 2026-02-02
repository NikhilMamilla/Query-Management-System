const db = require('../config/db');

class OTP {
    static async create(userId, emailOtp, mobileOtp, expiresAt) {
        // Delete any existing OTP for this user
        await db.execute('DELETE FROM otp WHERE user_id = ?', [userId]);

        const [result] = await db.execute(
            'INSERT INTO otp (user_id, email_otp, mobile_otp, expires_at) VALUES (?, ?, ?, ?)',
            [userId, emailOtp, mobileOtp, expiresAt]
        );
        return result.insertId;
    }

    static async findByUserId(userId) {
        const [rows] = await db.execute('SELECT * FROM otp WHERE user_id = ?', [userId]);
        return rows[0];
    }

    static async deleteByUserId(userId) {
        await db.execute('DELETE FROM otp WHERE user_id = ?', [userId]);
    }

    static async incrementAttempts(userId) {
        await db.execute('UPDATE otp SET attempt_count = attempt_count + 1 WHERE user_id = ?', [userId]);
    }
}

module.exports = OTP;
