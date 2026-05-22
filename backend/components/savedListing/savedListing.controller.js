const { success } = require('../../utils/response');
const service = require('./savedListing.service');

exports.getAll = async (req, res, next) => {
  try {
    const data = await service.getAll(req.user.id);
    res.json(success(data, 'Saved listings fetched'));
  } catch (error) {
    next(error);
  }
};

exports.saveListing = async (req, res, next) => {
  try {
    const data = await service.saveListing(req.user.id, req.params.listingId);
    res.status(201).json(success(data, 'Listing saved', 201));
  } catch (error) {
    next(error);
  }
};

exports.unsaveListing = async (req, res, next) => {
  try {
    const data = await service.unsaveListing(req.user.id, req.params.listingId);
    res.json(success(data, 'Listing unsaved'));
  } catch (error) {
    next(error);
  }
};

exports.moveToFolder = async (req, res, next) => {
  try {
    const data = await service.moveToFolder(
      req.user.id,
      req.params.listingId,
      req.body.folderId
    );
    res.json(success(data, 'Saved listing updated'));
  } catch (error) {
    next(error);
  }
};
