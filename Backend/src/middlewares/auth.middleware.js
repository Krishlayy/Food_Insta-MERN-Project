const foodModel=require('../models/admin.model');
const jwt = require('jsonwebtoken');
const userModel=require('../models/user.model');


async function foodMiddleware(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const admin=await foodModel.findById(decoded.id);
        req.admin=admin;
       
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}



async function userMiddleware(req, res, next) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]; // Bearer token
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        if (!user) return res.status(401).json({ message: 'User not found' });

        req.user = user;
        next();
    } catch (err) {
        console.error('User Middleware Error:', err);
        return res.status(401).json({ message: 'Unauthorized' });
    }
}



module.exports = {
    foodMiddleware,
    userMiddleware
    
};