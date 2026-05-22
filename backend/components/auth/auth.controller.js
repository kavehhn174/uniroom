const { success } = require('../../utils/response');
const authService = require('./auth.service');

exports.register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json(success(user, 'Registration successful', 201));
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const data = await authService.login(req.body);
    res.json(success(data, 'Login successful'));
  } catch (error) {
    next(error);
  }
};

exports.verifyEmail = async (req, res, next) => {
  try {
    const user = await authService.verifyEmail(req.body);
    res.json(success(user, 'Email verified'));
  } catch (error) {
    next(error);
  }
};

exports.resendOtp = async (req, res, next) => {
  try {
    const data = await authService.resendOtp(req.body);
    res.json(success(data, 'OTP sent'));
  } catch (error) {
    next(error);
  }
};

exports.requestPasswordReset = async (req, res, next) => {
  try {
    const data = await authService.requestPasswordReset(req.body);
    res.json(
      success(
        data,
        'If an account exists for this email, a reset code has been sent.'
      )
    );
  } catch (error) {
    next(error);
  }
};

exports.resendPasswordResetOtp = async (req, res, next) => {
  try {
    const data = await authService.resendPasswordResetOtp(req.body);
    res.json(success(data, 'Reset code sent'));
  } catch (error) {
    next(error);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const data = await authService.resetPassword(req.body);
    res.json(success(data, 'Password updated'));
  } catch (error) {
    next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    await authService.logout(req.user.jti, token);
    res.json(success(null, 'Logged out'));
  } catch (error) {
    next(error);
  }
};

exports.googleStub = async (req, res) => {
  // TODO: implement Google OAuth
  res.status(501).json(success(null, 'Not Implemented', 501));
};
