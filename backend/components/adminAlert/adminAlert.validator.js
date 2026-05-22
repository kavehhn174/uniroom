const Joi = require('joi');

exports.createSchema = Joi.object({
  message: Joi.string().required(),
  severity: Joi.string().valid('info', 'warning', 'critical')
});
