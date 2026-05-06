import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Middleware to protect routes
export const protectRoute = async (req, res, next) => {
  try {
    // FIX: token can be in header 'token' or 'Authorization: Bearer <token>'
    const token =
      req.headers.token ||
      (req.headers.authorization?.startsWith('Bearer ')
        ? req.headers.authorization.split(' ')[1]
        : null);

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: 'No token provided' });
    }

    // FIX: generatetoken signs with {userId}, so decode userId (not user)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log('Auth error:', error.message);
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// Return authenticated user info
export const checkAuth = (req, res) => {
  res.json({ success: true, user: req.user });
};
