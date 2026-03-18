const admin = require('../models/admin.model');
const foodModel = require('../models/food.model');

async function getFoodPartenerById(req, res) {
    const adminId = req.params.id;
    const foodPartener = await admin.findById(adminId).select('-password');
    const foods = await foodModel.find({ foodPartner: adminId });
    if (!foodPartener) {
        return res.status(404).json({ message: 'Food Partner not found' });
    }
    res.status(200).json({ message: 'Food Partner fetched successfully', foodPartener :{
        ...foodPartener.toObject(),
        foodItems: foods

    }});
}
module.exports = {
    getFoodPartenerById
};