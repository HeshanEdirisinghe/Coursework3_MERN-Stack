const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    try {
        const token = req.header('Authorization');
        if (!token) {
            return res.status(401).json({ message: 'No authentication token, access denied' });
        }

        const verified = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET || 'secretKey');
        if (!verified) {
            return res.status(401).json({ message: 'Token verification failed, authorization denied' });
        }

        req.user = verified.id;
        req.userRole = verified.role;
        next();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const adminAuth = (req, res, next) => {
    auth(req, res, () => {
        if (req.userRole !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied, Admin only' });
        }
        next();
    });
};

module.exports = { auth, adminAuth };
