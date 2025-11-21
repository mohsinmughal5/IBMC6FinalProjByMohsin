// middleware/auth.js
const jwt = require('jsonwebtoken');

const authenticateJWT = (req, res, next) => {
    // Check for token in the Authorization header (Bearer <token>)
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify the token using the secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Attach user info to the request object
        req.user = decoded; 
        next();
    } catch (err) {
        // If verification fails (e.g., token expired or invalid signature)
        res.status(401).json({ message: 'Invalid token.' });
    }
};

module.exports = authenticateJWT;