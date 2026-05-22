module.exports = (schema, property = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[property], {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(422).json({ success: false, errors: error.details });
  }

  req[property] = value;
  return next();
};
