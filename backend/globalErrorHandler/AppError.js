class AppError extends Error {
  constructor(errorKey, statusCode = 500, params = {}, meta = {}) {
    super(errorKey);
    this.errorKey = errorKey;
    this.statusCode = statusCode;
    this.params = params;
    this.meta = meta;
    this.isOperational = true;
  }
}

module.exports = AppError;
