const db = require('../config/db');

class Query {
    static async create(queryData) {
        const { user_id, query_text, query_id } = queryData;
        const [result] = await db.execute(
            'INSERT INTO queries (user_id, query_text, query_id) VALUES (?, ?, ?)',
            [user_id, query_text, query_id]
        );
        return result.insertId;
    }

    static async findByUserId(userId) {
        const [rows] = await db.execute(
            'SELECT * FROM queries WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        return rows;
    }

    static async getStatsByUserId(userId) {
        const [rows] = await db.execute(
            `SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending,
                SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) as resolved
            FROM queries WHERE user_id = ?`,
            [userId]
        );
        return rows[0];
    }

    static async findAllWithUserDetails() {
        // Join with users table to get name and email
        const [rows] = await db.execute(`
            SELECT 
                q.*, 
                u.full_name, 
                u.email, 
                u.mobile_number 
            FROM queries q
            JOIN users u ON q.user_id = u.id
            ORDER BY q.created_at DESC
        `);
        return rows;
    }

    static async updateStatus(queryId, status) {
        const [result] = await db.execute(
            'UPDATE queries SET status = ? WHERE id = ?',
            [status, queryId]
        );
        return result.affectedRows > 0;
    }

}

module.exports = Query;
