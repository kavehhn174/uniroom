exports.success = (data, message = 'OK', statusCode = 200) => ({
  success: true,
  statusCode,
  message,
  data
});
