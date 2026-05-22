const Joi = require('joi');

exports.updateFolderSchema = Joi.object({
  folderId: Joi.string().allow(null)
});
