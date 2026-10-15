const { validationResult, body, param, query } = require('express-validator');

/**
 * Middleware factory to run express-validator rules
 * @param {Array} validations - Array of validation chains
 */
const validate = (validations) => {
  return async (req, res, next) => {
    if (Array.isArray(validations)) {
      await Promise.all(validations.map((validation) => validation.run(req)));
    }

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path || err.param,
        message: err.msg,
        value: err.value
      }))
    });
  };
};

/**
 * Common validation rule sets
 */
const idParamValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer')
    .toInt()
];

// Product validation rules
const productCreateValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 255 })
    .withMessage('Name must not exceed 255 characters'),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.category_id)
    .isInt({ min: 1 })
    .withMessage('Category must be a valid category ID'),
  body('brand')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.brand_id)
    .isInt({ min: 1 })
    .withMessage('Brand must be a valid brand ID'),
  body('discount')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Discount must be between 0 and 100'),
  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be an integer >= 0'),
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),
  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string'),
  body('specification')
    .optional()
    .isObject()
    .withMessage('Specification must be an object'),
  body('images')
    .optional()
    .isArray()
    .withMessage('Images must be an array of image URLs'),
  body('featured')
    .optional()
    .isBoolean()
    .withMessage('Featured must be a boolean'),
  body('new')
    .optional()
    .isBoolean()
    .withMessage('New must be a boolean'),
  body('bestSeller')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.best_seller)
    .isBoolean()
    .withMessage('BestSeller must be a boolean')
];

const productUpdateValidation = [
  ...idParamValidation,
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Name cannot be empty')
    .isLength({ max: 255 })
    .withMessage('Name must not exceed 255 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.category_id)
    .isInt({ min: 1 })
    .withMessage('Category must be a valid category ID'),
  body('brand')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.brand_id)
    .isInt({ min: 1 })
    .withMessage('Brand must be a valid brand ID'),
  body('discount')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Discount must be between 0 and 100'),
  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be an integer >= 0'),
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),
  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string'),
  body('specification')
    .optional()
    .isObject()
    .withMessage('Specification must be an object'),
  body('images')
    .optional()
    .isArray()
    .withMessage('Images must be an array of image URLs'),
  body('featured')
    .optional()
    .isBoolean()
    .withMessage('Featured must be a boolean'),
  body('new')
    .optional()
    .isBoolean()
    .withMessage('New must be a boolean'),
  body('bestSeller')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.best_seller)
    .isBoolean()
    .withMessage('BestSeller must be a boolean')
];

// Category validation rules
const categoryCreateValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required')
    .isLength({ max: 100 })
    .withMessage('Name must not exceed 100 characters'),
  body('icon')
    .optional()
    .isString()
    .withMessage('Icon must be a string')
];

const categoryUpdateValidation = [
  ...idParamValidation,
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Category name cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Name must not exceed 100 characters'),
  body('icon')
    .optional()
    .isString()
    .withMessage('Icon must be a string')
];

// Brand validation rules
const brandCreateValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Brand name is required')
    .isLength({ max: 100 })
    .withMessage('Name must not exceed 100 characters'),
  body('logo')
    .optional()
    .isString()
    .withMessage('Logo must be a string')
];

const brandUpdateValidation = [
  ...idParamValidation,
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Brand name cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Name must not exceed 100 characters'),
  body('logo')
    .optional()
    .isString()
    .withMessage('Logo must be a string')
];

// Banner validation rules
const bannerCreateValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required'),
  body('image')
    .trim()
    .notEmpty()
    .withMessage('Image URL is required'),
  body('subtitle')
    .optional()
    .isString()
    .withMessage('Subtitle must be a string'),
  body('link')
    .optional()
    .isString()
    .withMessage('Link must be a string'),
  body('active')
    .optional()
    .isBoolean()
    .withMessage('Active must be a boolean')
];

const bannerUpdateValidation = [
  ...idParamValidation,
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty'),
  body('image')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Image cannot be empty'),
  body('subtitle')
    .optional()
    .isString()
    .withMessage('Subtitle must be a string'),
  body('link')
    .optional()
    .isString()
    .withMessage('Link must be a string'),
  body('active')
    .optional()
    .isBoolean()
    .withMessage('Active must be a boolean')
];

// Promotion validation rules
const promotionCreateValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required'),
  body('discount')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Discount must be between 0 and 100'),
  body('startDate')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.start_date)
    .isISO8601()
    .withMessage('StartDate must be a valid date (YYYY-MM-DD)'),
  body('endDate')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.end_date)
    .isISO8601()
    .withMessage('EndDate must be a valid date (YYYY-MM-DD)'),
  body('active')
    .optional()
    .isBoolean()
    .withMessage('Active must be a boolean'),
  body('productIds')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.product_ids)
    .isArray()
    .withMessage('ProductIds must be an array of integers')
];

const promotionUpdateValidation = [
  ...idParamValidation,
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty'),
  body('discount')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Discount must be between 0 and 100'),
  body('startDate')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.start_date)
    .isISO8601()
    .withMessage('StartDate must be a valid date (YYYY-MM-DD)'),
  body('endDate')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.end_date)
    .isISO8601()
    .withMessage('EndDate must be a valid date (YYYY-MM-DD)'),
  body('active')
    .optional()
    .isBoolean()
    .withMessage('Active must be a boolean'),
  body('productIds')
    .optional()
    .customSanitizer((val, { req }) => val ?? req.body.product_ids)
    .isArray()
    .withMessage('ProductIds must be an array of integers')
];

module.exports = {
  validate,
  idParamValidation,
  productCreateValidation,
  productUpdateValidation,
  categoryCreateValidation,
  categoryUpdateValidation,
  brandCreateValidation,
  brandUpdateValidation,
  bannerCreateValidation,
  bannerUpdateValidation,
  promotionCreateValidation,
  promotionUpdateValidation
};
