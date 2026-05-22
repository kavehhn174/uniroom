const { success } = require('../../utils/response');
const AppError = require('../../globalErrorHandler/AppError');
const catchAsync = require('../../globalErrorHandler/catchAsync');
const service = require('./errorDemo.service');

exports.getUser = catchAsync(async (req, res) => {
  const user = await service.findUserById(req.params.id);
  res.json(success(user, 'User fetched'));
});

exports.otpLimit = catchAsync(async (req, res) => {
  if (!req.query.time) {
    throw new AppError('OTPTimeLimit', 429, { time: 40 });
  }
  res.json(success({ time: Number(req.query.time) }, 'OK'));
});
