const jwt = require('jsonwebtoken');
const { findById } = require('../models/userModel');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch full user details from database
    const user = await findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;

    // **Debug log:**
    console.log('Authenticated user:', user);

    next();
  } catch (error) {
    console.error('Auth error:', error);
    res.status(401).json({ message: 'Unauthorized' });
  }
};

const requireAdminorProvider = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'provider')) {
    return next();
  }
  return res.status(403).json({ message: 'Access denied: admin or provider only' });
};


// EXPORT BOTH MIDDLEWARES AS NAMED EXPORTS
module.exports = { authMiddleware, requireAdminorProvider };
