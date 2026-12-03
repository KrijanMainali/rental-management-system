import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';



export const protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization
            &&
            req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                message: " not authorized , token missing",
                success: false
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id).select("-password");

        if (req.user && req.user.isBlocked) {
            return res.status(403).json({
                message: "Your account has been blocked by an admin",
                success: false
            });
        }
        next();

    } catch (error) {
        return res.status(401).json({
            message: "token invalid or expired",
            success: false
        })
    }
}


//role based authentication

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login first",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource",
      });
    }

    next();
  };
};