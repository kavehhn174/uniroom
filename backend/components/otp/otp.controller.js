const { success } = require('../../utils/response');

exports.notImplemented = (req, res) => {
  res.status(501).json(success(null, 'Not Implemented', 501));
};
