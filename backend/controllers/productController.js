/**
 * Product Controller
 * Handles product operations like listing, filtering, and searching
 */

const Product = require('../models/Product');

/**
 * Get all products with filtering and pagination
 * GET /api/products
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const {
      category,
      priceMin,
      priceMax,
      search,
      sort = '-createdAt',
      page = 1,
      limit = 12,
      occasion
    } = req.query;

    // Build filter query
    let filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (priceMin || priceMax) {
      filter.price = {};
      if (priceMin) filter.price.$gte = parseInt(priceMin);
      if (priceMax) filter.price.$lte = parseInt(priceMax);
    }

    if (search) {
      filter.$text = { $search: search };
    }

    if (occasion) {
      filter.occasion = occasion;
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const products = await Product
      .find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get product by ID
 * GET /api/products/:id
 */
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product
      .findById(req.params.id)
      .populate('reviews');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Increment view count
    product.views += 1;
    await product.save();

    res.json({
      success: true,
      product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get featured products
 * GET /api/products/featured
 */
exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product
      .find({ 
        isActive: true, 
        isFeatured: true 
      })
      .limit(8)
      .sort('-createdAt');

    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get new arrival products
 * GET /api/products/new-arrivals
 */
exports.getNewArrivals = async (req, res, next) => {
  try {
    const products = await Product
      .find({ 
        isActive: true, 
        isNewArrival: true 
      })
      .limit(8)
      .sort('-createdAt');

    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get best sellers
 * GET /api/products/bestsellers
 */
exports.getBestsellers = async (req, res, next) => {
  try {
    const products = await Product
      .find({ 
        isActive: true, 
        isBestseller: true 
      })
      .limit(8)
      .sort('-sales');

    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get products by category
 * GET /api/products/category/:category
 */
exports.getProductsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 12 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const products = await Product
      .find({ category, isActive: true })
      .skip(skip)
      .limit(parseInt(limit))
      .sort('-createdAt');

    const total = await Product.countDocuments({ category, isActive: true });

    res.json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all categories
 * GET /api/products/categories
 */
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Product.distinct('category');
    
    // Get count for each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => ({
        name: cat,
        count: await Product.countDocuments({ category: cat, isActive: true })
      }))
    );

    res.json({
      success: true,
      categories: categoriesWithCount
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Search products
 * GET /api/products/search
 */
exports.searchProducts = async (req, res, next) => {
  try {
    const { q, page = 1, limit = 12 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query should be at least 2 characters'
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const products = await Product
      .find(
        { $text: { $search: q }, isActive: true },
        { score: { $meta: 'textScore' } }
      )
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Product.countDocuments({ 
      $text: { $search: q }, 
      isActive: true 
    });

    res.json({
      success: true,
      query: q,
      count: products.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get product price range
 * GET /api/products/price-range
 */
exports.getPriceRange = async (req, res, next) => {
  try {
    const priceAgg = await Product.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      }
    ]);

    const { minPrice = 0, maxPrice = 10000 } = priceAgg[0] || {};

    res.json({
      success: true,
      priceRange: {
        min: Math.floor(minPrice),
        max: Math.ceil(maxPrice)
      }
    });
  } catch (error) {
    next(error);
  }
};
