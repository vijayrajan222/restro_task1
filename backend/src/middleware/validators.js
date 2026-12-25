const { body, param, query, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  return next();
};

const idParamValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Restaurant ID must be a positive integer')
    .toInt(),
  handleValidationErrors,
];

const listQueryValidation = [
  query('search').optional().isString().trim().isLength({ max: 120 }),
  query('cuisine').optional().isString().trim().isLength({ max: 80 }),
  handleValidationErrors,
];

const restaurantBodyValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Restaurant name is required')
    .isLength({ min: 2, max: 120 })
    .withMessage('Restaurant name must be between 2 and 120 characters'),
  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required')
    .isLength({ min: 5, max: 500 })
    .withMessage('Address must be between 5 and 500 characters'),
  body('contact')
    .trim()
    .notEmpty()
    .withMessage('Contact number is required')
    .isLength({ min: 7, max: 30 })
    .withMessage('Contact number must be between 7 and 30 characters')
    .matches(/^[0-9+\-()\s.]+$/)
    .withMessage('Contact number contains invalid characters'),
  body('email')
    .optional({ values: 'falsy' })
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .isLength({ max: 150 })
    .withMessage('Email must be at most 150 characters'),
  body('cuisine')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 80 })
    .withMessage('Cuisine must be at most 80 characters'),
  body('description')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be at most 1000 characters'),
  body('rating')
    .optional({ values: 'falsy' })
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be a number between 0 and 5')
    .toFloat(),
  handleValidationErrors,
];

module.exports = {
  idParamValidation,
  listQueryValidation,
  restaurantBodyValidation,
};
