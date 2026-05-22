const Folder = require('./folder.model');
const SavedListing = require('../savedListing/savedListing.model');
const AppError = require('../../globalErrorHandler/AppError');

exports.getAll = async (userId) => Folder.find({ user: userId });

exports.create = async (userId, payload) => {
  const count = await Folder.countDocuments({ user: userId });
  if (count >= 5) {
    throw new AppError('FolderLimitReached', 400);
  }
  return Folder.create({ ...payload, user: userId });
};

exports.update = async (userId, folderId, payload) => {
  const folder = await Folder.findOneAndUpdate(
    { _id: folderId, user: userId },
    payload,
    { new: true }
  );
  if (!folder) {
    throw new AppError('FolderNotFound', 404);
  }
  return folder;
};

exports.remove = async (userId, folderId) => {
  const folder = await Folder.findOneAndDelete({ _id: folderId, user: userId });
  if (!folder) {
    throw new AppError('FolderNotFound', 404);
  }
  await SavedListing.updateMany(
    { user: userId, folder: folderId },
    { folder: null }
  );
  return folder;
};
