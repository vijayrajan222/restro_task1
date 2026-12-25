const { Op } = require('sequelize');
const db = require('../models');

const normalizeOptionalField = (value) => {
  if (value === undefined || value === null) return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  return value;
};

const buildRestaurantPayload = (body) => ({
  name: body.name.trim(),
  address: body.address.trim(),
  contact: body.contact.trim(),
  email: normalizeOptionalField(body.email),
  cuisine: normalizeOptionalField(body.cuisine),
  description: normalizeOptionalField(body.description),
  rating: body.rating === undefined || body.rating === null || body.rating === ''
    ? null
    : Number(body.rating),
});

const getAllRestaurants = async (req, res, next) => {
  try {
    const { search, cuisine } = req.query;
    const where = {};

    if (search) {
      const pattern = `%${search.trim()}%`;
      where[Op.or] = [
        { name: { [Op.iLike]: pattern } },
        { address: { [Op.iLike]: pattern } },
        { contact: { [Op.iLike]: pattern } },
        { cuisine: { [Op.iLike]: pattern } },
      ];
    }

    if (cuisine && cuisine.toLowerCase() !== 'all') {
      where.cuisine = { [Op.iLike]: cuisine.trim() };
    }

    const restaurants = await db.Restaurant.findAll({
      where,
      order: [['created_at', 'DESC'], ['id', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    return next(error);
  }
};

const getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await db.Restaurant.findByPk(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    return next(error);
  }
};

const createRestaurant = async (req, res, next) => {
  try {
    const payload = buildRestaurantPayload(req.body);
    const restaurant = await db.Restaurant.create(payload);

    return res.status(201).json({
      success: true,
      message: 'Restaurant created successfully',
      data: restaurant,
    });
  } catch (error) {
    return next(error);
  }
};

const updateRestaurant = async (req, res, next) => {
  try {
    const restaurant = await db.Restaurant.findByPk(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    const payload = buildRestaurantPayload(req.body);
    await restaurant.update(payload);

    return res.status(200).json({
      success: true,
      message: 'Restaurant updated successfully',
      data: restaurant,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteRestaurant = async (req, res, next) => {
  try {
    const restaurant = await db.Restaurant.findByPk(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    await restaurant.destroy();

    return res.status(200).json({
      success: true,
      message: 'Restaurant deleted successfully',
      data: { id: restaurant.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
};
