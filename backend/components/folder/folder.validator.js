const Joi = require('joi');

exports.createSchema = Joi.object({
  name: Joi.string().max(50).required()
});

exports.updateSchema = Joi.object({
  name: Joi.string().max(50).required()
});
