const AppError = require('../globalErrorHandler/AppError');

module.exports = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('NotLoggedIn', 401));
  }
  if (!roles.includes(req.user.role)) {
    return next(new AppError('PermissionDenied', 403));
  }
  return next();
};
