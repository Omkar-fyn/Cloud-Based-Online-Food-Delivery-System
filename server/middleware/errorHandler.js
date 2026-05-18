/**
 * =====================================================
 * ERROR HANDLER MIDDLEWARE — middleware/errorHandler.js
 * =====================================================
 * Catches all errors thrown in routes/controllers and
 * sends a clean JSON error response.
 * =====================================================
 */

const errorHandler = (err, req, res, next) => {
  // Log the error for debugging (only in development)
  if (process.env.NODE_ENV === 'development') {
    console.error('🔴 Error:', err.stack);
  }

  // Default error values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Handle Mongoose validation errors (e.g., missing required fields)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(err.errors).map((val) => val.message);
    message = messages.join(', ');
  }

  // Handle Mongoose duplicate key errors (e.g., duplicate email)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `${field} already exists.`;
  }

  // Handle Mongoose cast errors (e.g., invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
