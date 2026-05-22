const bcrypt = require('bcryptjs');
const User = require('../user/user.model');
const OTPLog = require('../otp/otp.model');
const AppError = require('../../globalErrorHandler/AppError');
const redis = require('../../utils/redis');
const { sendEmail, isDevEmailMode, logDevOtp } = require('../../utils/email');
const {
  createAccessToken,
  createRefreshToken,
  decodeToken
} = require('../../utils/jwt');
const { sanitizeUser } = require('../user/user.service');

const OTP_TTL_SECONDS = 600;
const PASSWORD_RESET_KEY_PREFIX = 'password-reset:';

const generateOtp = () => `${Math.floor(100000 + Math.random() * 900000)}`;

const sendOtpEmail = async ({ to, code, subject, bodyIntro }) => {
  if (isDevEmailMode()) {
    logDevOtp(to, code, subject);
  }

  await sendEmail({
    to,
    subject,
    text: `${bodyIntro}\n\nYour code is: ${code}\n\nThis code expires in 10 minutes. If you did not request this, you can ignore this email.`,
  });
};

exports.register = async ({ email, password, displayName }) => {
  const normalizedEmail = email.toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new AppError('EmailAlreadyRegistered', 409);
  }

  const user = await User.create({ email: normalizedEmail, password, displayName });
  const code = generateOtp();
  await redis.set(`otp:${normalizedEmail}`, code, 'EX', OTP_TTL_SECONDS);
  await OTPLog.create({ email: normalizedEmail, code });

  await sendOtpEmail({
    to: normalizedEmail,
    code,
    subject: 'Verify your Uniroom email',
    bodyIntro: 'Welcome to Uniroom. Use this code to verify your email address.',
  });

  const sanitized = sanitizeUser(user);
  return isDevEmailMode() ? { ...sanitized, devOtp: code } : sanitized;
};

exports.login = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  if (!user) {
    throw new AppError('InvalidCredentials', 401);
  }
  if (!user.isActive) {
    throw new AppError('AccountInactive', 403);
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('InvalidCredentials', 401);
  }

  const access = createAccessToken({
    sub: user.id,
    role: user.role,
    email: user.email
  });
  const refresh = createRefreshToken({
    sub: user.id,
    role: user.role,
    email: user.email
  });

  if (refresh.expiresInSeconds) {
    await redis.set(
      `refresh:${user.id}:${refresh.jti}`,
      refresh.token,
      'EX',
      refresh.expiresInSeconds
    );
  }

  return {
    user: sanitizeUser(user),
    tokens: {
      access: access.token,
      refresh: refresh.token
    }
  };
};

exports.verifyEmail = async ({ email, code }) => {
  const normalizedEmail = email.toLowerCase();
  const stored = await redis.get(`otp:${normalizedEmail}`);
  if (!stored || stored !== code) {
    throw new AppError('InvalidOrExpiredOtp', 400);
  }

  const user = await User.findOneAndUpdate(
    { email: normalizedEmail },
    { isEmailVerified: true },
    { new: true }
  );
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId: normalizedEmail });
  }

  await redis.del(`otp:${normalizedEmail}`);
  return sanitizeUser(user);
};

exports.resendOtp = async ({ email }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId: normalizedEmail });
  }
  if (user.isEmailVerified) {
    throw new AppError('EmailAlreadyVerified', 400);
  }

  const code = generateOtp();
  await redis.set(`otp:${normalizedEmail}`, code, 'EX', OTP_TTL_SECONDS);
  await OTPLog.create({ email: normalizedEmail, code });

  await sendOtpEmail({
    to: normalizedEmail,
    code,
    subject: 'Your Uniroom verification code',
    bodyIntro: 'Use this code to verify your email address.',
  });

  return isDevEmailMode()
    ? { email: normalizedEmail, devOtp: code }
    : { email: normalizedEmail };
};

exports.requestPasswordReset = async ({ email }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (user && user.isActive) {
    const code = generateOtp();
    await redis.set(
      `${PASSWORD_RESET_KEY_PREFIX}${normalizedEmail}`,
      code,
      'EX',
      OTP_TTL_SECONDS
    );
    await OTPLog.create({ email: normalizedEmail, code });

    await sendOtpEmail({
      to: normalizedEmail,
      code,
      subject: 'Reset your Uniroom password',
      bodyIntro: 'Use this code to reset your password.',
    });

    const includeDevOtp = isDevEmailMode() || process.env.NODE_ENV === 'test';
    return includeDevOtp
      ? { email: normalizedEmail, devOtp: code }
      : { email: normalizedEmail };
  }

  return { email: normalizedEmail };
};

exports.resendPasswordResetOtp = async ({ email }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user || !user.isActive) {
    return { email: normalizedEmail };
  }

  const code = generateOtp();
  await redis.set(
    `${PASSWORD_RESET_KEY_PREFIX}${normalizedEmail}`,
    code,
    'EX',
    OTP_TTL_SECONDS
  );
  await OTPLog.create({ email: normalizedEmail, code });

  await sendOtpEmail({
    to: normalizedEmail,
    code,
    subject: 'Your Uniroom password reset code',
    bodyIntro: 'Use this code to reset your password.',
  });

  const includeDevOtp = isDevEmailMode() || process.env.NODE_ENV === 'test';
  return includeDevOtp
    ? { email: normalizedEmail, devOtp: code }
    : { email: normalizedEmail };
};

exports.resetPassword = async ({ email, code, password }) => {
  const normalizedEmail = email.toLowerCase();
  const stored = await redis.get(`${PASSWORD_RESET_KEY_PREFIX}${normalizedEmail}`);
  if (!stored || stored !== code) {
    throw new AppError('InvalidOrExpiredOtp', 400);
  }

  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId: normalizedEmail });
  }
  if (!user.isActive) {
    throw new AppError('AccountInactive', 403);
  }

  user.password = password;
  await user.save();
  await redis.del(`${PASSWORD_RESET_KEY_PREFIX}${normalizedEmail}`);

  return { email: normalizedEmail };
};

exports.logout = async (tokenJti, token) => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) {
    throw new AppError('InvalidToken', 400);
  }
  const ttl = Math.max(0, decoded.exp - Math.floor(Date.now() / 1000));
  if (ttl > 0) {
    await redis.set(`blacklist:${tokenJti}`, '1', 'EX', ttl);
  }
  return true;
};
