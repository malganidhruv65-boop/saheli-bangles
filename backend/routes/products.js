/**
 * Product Routes
 */

const express = require('express');
const productController = require('../controllers/productController');

const router = express.Router();

// Routes
router.get('/', productController.getAllProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/new-arrivals', productController.getNewArrivals);
router.get('/bestsellers', productController.getBestsellers);
router.get('/categories', productController.getCategories);
router.get('/price-range', productController.getPriceRange);
router.get('/search', productController.searchProducts);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/:id', productController.getProductById);

module.exports = router;
