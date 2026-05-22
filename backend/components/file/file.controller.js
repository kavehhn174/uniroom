const { success } = require('../../utils/response');
const AppError = require('../../globalErrorHandler/AppError');
const fileService = require('./file.service');

exports.upload = async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) {
      throw new AppError('NoFileFound', 422);
    }
    const created = await fileService.createFile({
      url: `/uploads/${file.filename}`,
      filename: file.filename,
      mimetype: file.mimetype,
      size: file.size
    });
    return res.status(201).json(success(created, 'File uploaded', 201));
  } catch (error) {
    return next(error);
  }
};
