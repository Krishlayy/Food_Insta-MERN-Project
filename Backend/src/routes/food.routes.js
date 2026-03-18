const express = require('express');
const router = express.Router();
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');


const upload = multer({ 
    storage: multer.memoryStorage(),});

router.post('/',authMiddleware.foodMiddleware,upload.single("video"), foodController.createFood);

router.get('/', authMiddleware.foodMiddleware, foodController.getAllFoods);

router.post('/like', authMiddleware.userMiddleware, foodController.likeFood);

router.post('/save', authMiddleware.userMiddleware, foodController.saveFood);

router.get('/save', authMiddleware.userMiddleware, foodController.getSavedFoods);



module.exports = router;
