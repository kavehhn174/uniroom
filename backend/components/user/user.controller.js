const { success } = require('../../utils/response');
const userService = require('./user.service');

exports.getSelf = async (req, res, next) => {
  try {
    const user = await userService.getSelf(req.user.id);
    res.json(success(user, 'Profile fetched'));
  } catch (error) {
    next(error);
  }
};

exports.updateSelf = async (req, res, next) => {
  try {
    const user = await userService.updateSelf(req.user.id, req.body);
    res.json(success(user, 'Profile updated'));
  } catch (error) {
    next(error);
  }
};

exports.deleteSelf = async (req, res, next) => {
  try {
    const user = await userService.deleteSelf(req.user.id);
    res.json(success(user, 'Account deactivated'));
  } catch (error) {
    next(error);
  }
};

exports.adminGetAll = async (req, res, next) => {
  try {
    const data = await userService.adminGetAll(req.query.page, req.query.limit);
    res.json(success(data, 'Users fetched'));
  } catch (error) {
    next(error);
  }
};

exports.adminGetById = async (req, res, next) => {
  try {
    const user = await userService.adminGetById(req.params.id);
    res.json(success(user, 'User fetched'));
  } catch (error) {
    next(error);
  }
};

exports.adminUpdate = async (req, res, next) => {
  try {
    const user = await userService.adminUpdate(req.params.id, req.body);
    res.json(success(user, 'User updated'));
  } catch (error) {
    next(error);
  }
};

exports.adminDelete = async (req, res, next) => {
  try {
    const user = await userService.adminDelete(req.params.id);
    res.json(success(user, 'User deactivated'));
  } catch (error) {
    next(error);
  }
};
