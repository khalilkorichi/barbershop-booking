import jwt from 'jsonwebtoken';
import config from '../config/env.js';
import Admin from '../models/Admin.model.js';
import ApiResponse from '../utils/ApiResponse.js';

const authMiddleware = async (req, res, next) => {
  try {
    let token;

    // Check cookie first, then Authorization header
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return ApiResponse.error(res, 'Not authorized - No token', 401);
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    const admin = await Admin.findById(decoded.id).select('-password');

    if (!admin) {
      return ApiResponse.error(res, 'Not authorized - Admin not found', 401);
    }

    req.admin = admin;
    next();
  } catch (error) {
    return ApiResponse.error(res, 'Not authorized - Invalid token', 401);
  }
};

export default authMiddleware;
