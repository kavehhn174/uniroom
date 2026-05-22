const AppError = require('../globalErrorHandler/AppError');
const redis = require('../utils/redis');
const { verifyAccessToken } = require('../utils/jwt');

module.exports = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new AppError('NotLoggedIn', 401));
  }

  const token = header.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);
    const isBlacklisted = await redis.get(`blacklist:${payload.jti}`);
    if (isBlacklisted) {
      return next(new AppError('TokenRevoked', 401));
    }
    req.user = {
      id: payload.sub,
      role: payload.role,
      jti: payload.jti,
      email: payload.email
    };
    return next();
  } catch (error) {
    return next(new AppError('NotLoggedIn', 401));
  }
};
