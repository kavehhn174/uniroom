const OTPLog = require('./otp.model');

exports.getAll = async () => OTPLog.find();
