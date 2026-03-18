const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    Name: { type: String, required: true, unique: true },
    Phone: { type: String, required: false },
    Address: { type: String, required: false },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, { timestamps: true });
const Admin = mongoose.model('Admin', adminSchema);
module.exports = Admin;