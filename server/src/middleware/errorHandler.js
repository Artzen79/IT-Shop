/**
 * Centralized Error Handling Middleware
 * Ensures clean error responses and prevents leaking stack traces or sensitive credentials.
 */

// Not Found handler for undefined routes
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Not Found - ${req.method} ${req.originalUrl}`
  });
};

// Global error handler
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal Server Error';

  // PostgreSQL Error Handling
  if (err.code) {
    switch (err.code) {
      case '23505': // unique_violation
        statusCode = 409;
        message = 'A resource with this identifier or unique attribute already exists.';
        break;
      case '23503': // foreign_key_violation
        statusCode = 400;
        message = 'Foreign key constraint failed. Referenced resource does not exist.';
        break;
      case '22P02': // invalid_text_representation
        statusCode = 400;
        message = 'Invalid data format provided.';
        break;
      case '42703': // undefined_column
        statusCode = 400;
        message = 'Invalid field specified in query.';
        break;
      default:
        // Do not leak database internals for unrecognized codes
        if (statusCode === 500) {
          message = 'Database operation failed.';
        }
        break;
    }
  }

  // Internal server error log
  console.error(`[Error] ${req.method} ${req.originalUrl}:`, err.message);
  if (process.env.NODE_ENV === 'development' && err.stack) {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(err.errors ? { errors: err.errors } : {})
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};
