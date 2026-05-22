const Joi = require('joi');

exports.createSchema = Joi.object({
  title: Joi.string().required(),
  message: Joi.string().required()
});
