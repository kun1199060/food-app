// Food Routes - get all food items
const express = require("express");
const router = express.Router();
const { getAllFoods } = require("../controllers/foodController");

// GET /api/food
router.get("/", getAllFoods);

module.exports = router;