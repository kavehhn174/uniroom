const Joi = require('joi');

exports.updateSelfSchema = Joi.object({
  displayName: Joi.string().max(100),
  phoneNumber: Joi.string().max(30),
  sharePhoneNumber: Joi.boolean()
}).min(1);

exports.adminUpdateSchema = Joi.object({
  displayName: Joi.string().max(100),
  phoneNumber: Joi.string().max(30),
  sharePhoneNumber: Joi.boolean(),
  role: Joi.string().valid('user', 'admin'),
  tier: Joi.string().valid('free', 'paid'),
  isActive: Joi.boolean()
}).min(1);

exports.paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20)
});
