const User = require('../../components/user/user.model');
const { createAccessToken } = require('../../utils/jwt');

const createUser = async (overrides = {}) => {
  const user = await User.create({
    email: overrides.email || `user-${Date.now()}@test.com`,
    password: overrides.password || 'Password123!',
    isEmailVerified: overrides.isEmailVerified ?? true,
    displayName: overrides.displayName || 'Test User',
    phoneNumber: overrides.phoneNumber || '12345678',
    sharePhoneNumber: overrides.sharePhoneNumber ?? false,
    role: overrides.role || 'user',
    tier: overrides.tier || 'free',
    totalLiveDays: overrides.totalLiveDays || 0,
    isActive: overrides.isActive ?? true
  });
  return user;
};

const createTokenForUser = (user) => {
  const access = createAccessToken({
    sub: user.id,
    role: user.role,
    email: user.email
  });
  return access.token;
};

module.exports = {
  createUser,
  createTokenForUser
};
