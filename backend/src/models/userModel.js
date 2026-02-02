const db = require('../config/db');

class User {
    static async findByContact(email, mobile) {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ? OR mobile_number = ?',
            [email, mobile]
        );
        return rows[0];
    }

    static async create(userData) {
        const { full_name, age, gender, qualification, college_name, location, mobile_number, email } = userData;
        const [result] = await db.execute(
            'INSERT INTO users (full_name, age, gender, qualification, college_name, location, mobile_number, email, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, "inactive")',
            [full_name, age, gender, qualification, college_name, location, mobile_number, email]
        );
        return result.insertId;
    }

    static async activate(id) {
        await db.execute('UPDATE users SET status = "active" WHERE id = ?', [id]);
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = User;
