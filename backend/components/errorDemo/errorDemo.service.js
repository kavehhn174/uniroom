const AppError = require('../../globalErrorHandler/AppError');

exports.findUserById = async (userId) => {
  if (userId === 'missing') {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return { id: userId, name: 'Demo User' };
};
