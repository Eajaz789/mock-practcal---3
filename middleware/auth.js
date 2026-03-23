const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');
        if (!authHeader) {
            return res.status(401).json({ message: 'Authentication required. No token provided.' });
        }

        const token = authHeader.replace('Bearer ', '');
        const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_key_for_development';
        const decoded = jwt.verify(token, jwtSecret);
        req.admin = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Authentication required. Invalid Token.' });
    }
};

module.exports = auth;
