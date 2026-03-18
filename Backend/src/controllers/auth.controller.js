const User = require('../models/user.model');
const Admin = require('../models/admin.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { username, email, password } = req.body;
    const isExistingUser = await User.findOne({ email });
    if (isExistingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user=await User.create({ username, email, password: hashedPassword });
    const token = jwt.sign({ id: user._id,},process.env.JWT_SECRET)
    res.cookie('token', token)
    res.status(201).json({ message: 'User registered successfully' ,user:{
        id: user._id,
        username: user.username,
        email: user.email
    }});
}
async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user._id,},process.env.JWT_SECRET)
    res.cookie('token', token)
    res.status(200).json({ message: 'Login successful',token: token,user:{
        id: user._id,
        username: user.username,
        email: user.email
    }
    
 });
}

function logoutUser(req, res) {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}

async function registerAdmin(req, res) {
    const { Name,Phone,Address,email,password } = req.body;
    const isExistingAdmin = await Admin.findOne({ email });
    if (isExistingAdmin) {
        return res.status(400).json({ message: 'Admin already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ Name, email, password: hashedPassword ,Phone,Address});
    const token = jwt.sign({ id: admin._id,},process.env.JWT_SECRET)
    res.cookie('token', token)
    res.status(201).json({ message: 'Admin registered successfully',admin:{
        id: admin._id,
        
        email: admin.email,
        Name: admin.Name,
        Phone: admin.Phone,
        Address: admin.Address
    } });
}

async function loginAdmin(req, res) {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: admin._id,},process.env.JWT_SECRET)
    res.cookie('token', token)
    res.status(200).json({ message: 'Login successful',admin:{
        id: admin._id,
        username: admin.username,
        email: admin.email
    } });
}

async function logoutAdmin(req, res) {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}
    

module.exports = { 
    registerUser,
    loginUser,
    logoutUser,
    registerAdmin,
    loginAdmin,
    logoutAdmin
};