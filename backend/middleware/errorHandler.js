/**
 * Error Handler Middleware
 * Centralized error handling for all API errors
 */

const errorHandler = (err, req, res, next) => {
  // Set default values
  let error = { ...err };
  error.message = err.message;

  // Log error details to console
  console.error(`\n❌ Error occurred:`);
  console.error(`   Type: ${err.constructor.name}`);
  console.error(`   Message: ${err.message}`);
  console.error(`   Status: ${error.statusCode || 500}\n`);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    error.statusCode = 400;
    error.success = false;
    error.message = messages.join(', ');
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error.statusCode = 400;
    error.success = false;
    error.message = `${field} already exists`;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error.statusCode = 401;
    error.success = false;
    error.message = 'Invalid token';
  }

  if (err.name === 'TokenExpiredError') {
    error.statusCode = 401;
    error.success = false;
    error.message = 'Token expired';
  }

  // Cast error (Invalid ID)
  if (err.name === 'CastError') {
    error.statusCode = 400;
    error.success = false;
    error.message = 'Invalid ID format';
  }

  // Send error response
  res.status(error.statusCode || 500).json({
    success: error.success || false,
    message: error.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
