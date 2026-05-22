const Joi = require('joi');

exports.createSchema = Joi.object({
  key: Joi.string().required(),
  description: Joi.string().allow('')
});
