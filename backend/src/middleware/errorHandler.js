import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";

function errorHandler(err, req, res, next) {
  let error = err;

  if (!(error instanceof ApiError)) {
    let statusCode = error.statusCode || 500;
    let message = error.message || "Internal server error";
    let errors = [];

    if (error.name === "ValidationError") {
      statusCode = 400;
      errors = Object.values(error.errors).map((e) => e.message);
      message = "Validation failed";
    } else if (error.name === "CastError") {
      statusCode = 400;
      message = `Invalid value for field "${error.path}"`;
    } else if (error.code === 11000) {
      statusCode = 409;
      const field = Object.keys(error.keyValue || {})[0];
      message = field ? `${field} already in use` : "Duplicate value";
    } else if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      statusCode = 401;
      message = "Invalid or expired session";
    }

    error = new ApiError(statusCode, message, errors, false);
  }

  if (!error.isOperational) {
    console.error("[unexpected error]", err);
  }

  return res.status(error.statusCode).json({
    success: false,
    message: error.message,
    errors: error.errors || [],
    ...(env.NODE_ENV === "development" ? { stack: err.stack } : {}),
  });
}

export default errorHandler;
