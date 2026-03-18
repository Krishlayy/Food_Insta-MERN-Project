const express = require('express');
const foodController = require('../controllers/food-partener.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get("/:id",
    authMiddleware.userMiddleware,
    foodController.getFoodPartenerById
)





module.exports = router;