const Admin = require('../models/adminModel');
const Query = require('../models/queryModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.signup = async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        const existingAdmin = await Admin.findByEmail(email);
        if (existingAdmin) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        const adminId = await Admin.create(full_name, email, password);
        res.status(201).json({ success: true, message: 'Admin created successfully' });
    } catch (error) {
        console.error('Admin Signup Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findByEmail(email);
        if (!admin) return res.status(401).json({ message: 'Invalid credentials' });

        const isMatch = await Admin.verifyPassword(password, admin.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign(
            { adminId: admin.id, role: 'admin' },
            process.env.JWT_SECRET,
            { expiresIn: '12h' }
        );

        res.status(200).json({
            success: true,
            token,
            admin: { id: admin.id, name: admin.full_name, email: admin.email }
        });
    } catch (error) {
        console.error('Admin Login Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getAllQueries = async (req, res) => {
    try {
        const queries = await Query.findAllWithUserDetails();
        res.status(200).json({ success: true, queries });
    } catch (error) {
        console.error('Get All Queries Error:', error);
        res.status(500).json({ message: 'Error fetching queries' });
    }
};

exports.updateQueryStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'Pending', 'Resolved', 'In Progress'

        if (!['Pending', 'Resolved', 'In Progress'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const success = await Query.updateStatus(id, status);
        if (success) {
            res.status(200).json({ success: true, message: 'Status updated' });
        } else {
            res.status(404).json({ message: 'Query not found' });
        }
    } catch (error) {
        console.error('Update Status Error:', error);
        res.status(500).json({ message: 'Error updating status' });
    }
};
