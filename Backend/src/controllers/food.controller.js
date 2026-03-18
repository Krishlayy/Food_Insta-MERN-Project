const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const { v4: uuid } = require("uuid");
const Likes = require('../models/likes.model');
const save = require('../models/save.model');
const food = require('../models/food.model');


async function createFood(req, res) {
    console.log(req.admin);
    console.log(req.body);
    console.log(req.file);
    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid() );
    console.log(fileUploadResult);

    const food = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.admin._id
    });
    res.status(201).json({ message: 'Food created successfully', food });
}

async function getAllFoods(req, res) {
    const foods = await foodModel.find({})
    res.status(200).json({ 
        message: 'Foods fetched successfully',
        foods
     });  
}  

async function likeFood(req, res) {
    const { foodId } = req.body;
    const userId = req.user;
    const isLiked = await Likes.findOne({ food: foodId, user: userId });
    if (isLiked) {
        await Likes.deleteOne({
            food: foodId,
            user: userId
        });
        await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });
        return res.status(200).json({ message: 'Food unliked successfully' });
    }
    const like = await Likes.create({
        food: foodId,
        user: userId
    });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });
    res.status(201).json({ message: 'Food liked successfully', like });
}

async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const userId = req.user._id;

    const existingSave = await save.findOne({ food: foodId, user: userId });

    if (existingSave) {
      await save.deleteOne({ food: foodId, user: userId });
      await food.findByIdAndUpdate(foodId, { $inc: { saveCount: -1 } });
      return res.status(200).json({ message: "Food unsaved successfully" });
    }

    const newSave = await save.create({
      food: foodId,
      user: userId,
    });

    await food.findByIdAndUpdate(foodId, { $inc: { saveCount: 1 } });

    res.status(201).json({ message: "Food saved successfully", save: newSave });
  } catch (error) {
    console.error("Error in saveFood:", error);
    res.status(500).json({ message: error.message });
  }
}

async function getSavedFoods(req, res) {
    const userId = req.user;
    const savedFoods = await save.find({ user: userId }).populate('food');
    if (!savedFoods || savedFoods.length === 0
    ) { return res.status(404).json({ message: 'No saved foods found' }); }
    res.status(200).json({ message: 'Saved foods fetched successfully', savedFoods });
}


     
module.exports = {
    createFood,
    getAllFoods,
    likeFood,
    saveFood,
    getSavedFoods,
    
};
