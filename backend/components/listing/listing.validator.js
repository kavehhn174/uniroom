const Joi = require('joi');

const locationSchema = Joi.object({
  type: Joi.string().valid('Point').required(),
  coordinates: Joi.array().items(Joi.number()).length(2).required()
});

const contactDetailsSchema = Joi.object({
  phone: Joi.string(),
  email: Joi.string().email(),
  whatsapp: Joi.string(),
  telegram: Joi.string(),
  sms: Joi.string(),
  other: Joi.string()
});

exports.createSchema = Joi.object({
  type: Joi.string().valid('room', 'house').required(),
  area: Joi.number().min(0),
  rentPrice: Joi.number().required(),
  isAllInclusive: Joi.boolean().required(),
  approximateBillsCost: Joi.when('isAllInclusive', {
    is: false,
    then: Joi.number().required(),
    otherwise: Joi.forbidden()
  }),
  hasResidenza: Joi.boolean(),
  hasPrivateBathroom: Joi.boolean().required(),
  city: Joi.string().trim().required(),
  neighborhood: Joi.string(),
  street: Joi.string(),
  location: locationSchema.optional(),
  totalPeopleInHouse: Joi.number().required(),
  peopleInRoom: Joi.number().required(),
  availabilityDate: Joi.date().required(),
  hasAgencyFee: Joi.boolean(),
  depositAmount: Joi.number(),
  description: Joi.string().max(2000),
  contactDetails: contactDetailsSchema,
  images: Joi.array().items(Joi.string())
});

exports.adminCreateSchema = exports.createSchema.keys({
  owner: Joi.string().required()
});

exports.updateSchema = Joi.object({
  type: Joi.string().valid('room', 'house'),
  area: Joi.number().min(0),
  rentPrice: Joi.number(),
  isAllInclusive: Joi.boolean(),
  approximateBillsCost: Joi.number(),
  hasResidenza: Joi.boolean(),
  hasPrivateBathroom: Joi.boolean(),
  city: Joi.string().trim(),
  neighborhood: Joi.string(),
  street: Joi.string(),
  location: locationSchema,
  totalPeopleInHouse: Joi.number(),
  peopleInRoom: Joi.number(),
  availabilityDate: Joi.date(),
  hasAgencyFee: Joi.boolean(),
  depositAmount: Joi.number(),
  description: Joi.string().max(2000),
  contactDetails: contactDetailsSchema,
  images: Joi.array().items(Joi.string()),
  status: Joi.string().valid('active', 'paused', 'deleted', 'expired')
}).min(1);

const boolQuery = Joi.boolean().truthy('true', '1').falsy('false', '0');
const numberQuery = Joi.number().empty('').empty(null);

exports.querySchema = Joi.object({
  type: Joi.string().valid('room', 'house'),
  minPrice: numberQuery,
  maxPrice: numberQuery,
  minArea: numberQuery,
  maxArea: numberQuery,
  minApproximateBillsCost: numberQuery,
  maxApproximateBillsCost: numberQuery,
  minDeposit: numberQuery,
  maxDeposit: numberQuery,
  isAllInclusive: boolQuery,
  hasResidenza: boolQuery,
  hasPrivateBathroom: boolQuery,
  hasAgencyFee: boolQuery,
  hasDeposit: boolQuery,
  city: Joi.string().trim().empty('').empty(null),
  neighborhood: Joi.string().trim().empty('').empty(null),
  availableFrom: Joi.date().iso(),
  availableTo: Joi.date().iso(),
  minPeopleInRoom: numberQuery.integer().min(1),
  maxPeopleInRoom: numberQuery.integer().min(1),
  minTotalPeopleInHouse: numberQuery.integer().min(1),
  maxTotalPeopleInHouse: numberQuery.integer().min(1),
  sortBy: Joi.string().valid('rentPrice', 'createdAt', 'availabilityDate', 'area'),
  sortOrder: Joi.string().valid('asc', 'desc'),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  includeFacets: boolQuery.default(true)
});
