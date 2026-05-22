const Joi = require('joi');

exports.createSchema = Joi.object({
  name: Joi.string().required(),
  permissions: Joi.array().items(Joi.string())
});
