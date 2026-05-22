const ErrorLocalization = require('./errorLocalization');
const AppError = require('./AppError');
const config = require('../config/index');

const localizer = new ErrorLocalization({
  defaultLanguage: config.defaultLanguage
});

const detectLanguage = (req) => {
  if (req.user && req.user.language) {
    return req.user.language;
  }
  const header = req.headers['x-lang'] || req.headers['accept-language'];
  if (header) {
    const primary = header.split(',')[0].trim();
    return primary;
  }
  return config.defaultLanguage;
};

module.exports = (err, req, res, next) => {
  const isOperational = err instanceof AppError || err.isOperational === true;
  const language = detectLanguage(req);
  const statusCode = isOperational ? err.statusCode || 500 : 500;
  const errorKey = isOperational ? err.errorKey : 'InternalServerError';
  const params = err.params || {};
  const localized = localizer.translate(errorKey, params, language);

  const response = {
    status: statusCode >= 500 ? 'error' : 'fail',
    message: localized.message,
    errorKey: localized.errorKey,
    code: localized.code,
    statusCode
  };

  if (config.env !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
