const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Admin
exports.register = async (req, res) => {
    try {
        const { username, email, password, confirm_password, status } = req.body;

        if (password !== confirm_password) {
            return res.status(400).json({ message: 'Password and confirm password must match.' });
        }

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ message: 'Email is already registered.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const created_date = new Date().toISOString();
        const updated_date = new Date().toISOString();

        const newAdmin = new Admin({
            username,
            email,
            password: hashedPassword,
            confirm_password: hashedPassword,
            status: status !== undefined ? status : "active",
            created_date,
            updated_date
        });

        await newAdmin.save();

        res.status(201).json({ message: 'Admin registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Login Admin
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(400).json({ message: 'Invalid Credentials.' });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials.' });
        }

        const payload = {
            id: admin._id,
            email: admin.email
        };

        console.log('JWT_SECRET in login:', process.env.JWT_SECRET ? 'YES' : 'NO');
        console.log('JWT_SECRET value:', process.env.JWT_SECRET);
        const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_key_for_development';
        const token = jwt.sign(payload, jwtSecret, { expiresIn: '1d' });

        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
