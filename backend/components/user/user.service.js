const User = require('./user.model');
const AppError = require('../../globalErrorHandler/AppError');

const sanitizeUser = (user) => {
  if (!user) return null;
  const data = user.toObject ? user.toObject() : { ...user };
  delete data.password;
  if (data.sharePhoneNumber === false) {
    delete data.phoneNumber;
  }
  return data;
};

exports.getSelf = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return sanitizeUser(user);
};

exports.updateSelf = async (userId, updates) => {
  const user = await User.findByIdAndUpdate(userId, updates, {
    new: true
  });
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return sanitizeUser(user);
};

exports.deleteSelf = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true }
  );
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return sanitizeUser(user);
};

exports.adminGetAll = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([
    User.find().skip(skip).limit(limit),
    User.countDocuments()
  ]);
  return {
    data: users.map(sanitizeUser),
    page,
    limit,
    total
  };
};

exports.adminGetById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return sanitizeUser(user);
};

exports.adminUpdate = async (userId, updates) => {
  const user = await User.findByIdAndUpdate(userId, updates, { new: true });
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return sanitizeUser(user);
};

exports.adminDelete = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true }
  );
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  return sanitizeUser(user);
};

exports.sanitizeUser = sanitizeUser;
