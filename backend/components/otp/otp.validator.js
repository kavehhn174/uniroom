const Joi = require('joi');

exports.createSchema = Joi.object({
  email: Joi.string().email().required(),
  code: Joi.string().length(6).required()
});
