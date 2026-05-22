const { success } = require('../../utils/response');
const service = require('./folder.service');

exports.getAll = async (req, res, next) => {
  try {
    const data = await service.getAll(req.user.id);
    res.json(success(data, 'Folders fetched'));
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const data = await service.create(req.user.id, req.body);
    res.status(201).json(success(data, 'Folder created', 201));
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = await service.update(req.user.id, req.params.id, req.body);
    res.json(success(data, 'Folder updated'));
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const data = await service.remove(req.user.id, req.params.id);
    res.json(success(data, 'Folder deleted'));
  } catch (error) {
    next(error);
  }
};
