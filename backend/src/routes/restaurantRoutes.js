const express = require('express');
const {
  getAllRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} = require('../controllers/restaurantController');
const {
  idParamValidation,
  listQueryValidation,
  restaurantBodyValidation,
} = require('../middleware/validators');

const router = express.Router();

router.get('/', listQueryValidation, getAllRestaurants);
router.get('/:id', idParamValidation, getRestaurantById);
router.post('/', restaurantBodyValidation, createRestaurant);
router.put('/:id', idParamValidation, restaurantBodyValidation, updateRestaurant);
router.delete('/:id', idParamValidation, deleteRestaurant);

module.exports = router;
