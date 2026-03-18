const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    video:{ type: String, required: true },
    description: { type: String, required: true },
    foodPartner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin',
        required: true
    },
    likeCount: { type: Number, default: 0},
    saveCount: { type: Number, default: 0},
   
}, );

const Food = mongoose.model('Food', FoodSchema);
module.exports = Food;

