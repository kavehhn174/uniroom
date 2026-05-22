const SavedListing = require('./savedListing.model');
const Listing = require('../listing/listing.model');
const Folder = require('../folder/folder.model');
const AppError = require('../../globalErrorHandler/AppError');
const { sanitizeListing } = require('../listing/listing.service');

exports.getAll = async (userId) => {
  const saved = await SavedListing.find({ user: userId }).populate('listing');
  return saved.map((item) => {
    const data = item.toObject();
    data.listing = sanitizeListing(data.listing);
    return data;
  });
};

exports.saveListing = async (userId, listingId) => {
  const listing = await Listing.findOne({
    _id: listingId,
    status: 'active'
  });
  if (!listing) {
    throw new AppError('ListingNotFound', 404);
  }

  try {
    const saved = await SavedListing.create({
      user: userId,
      listing: listingId
    });
    return saved;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError('ListingAlreadySaved', 400);
    }
    throw error;
  }
};

exports.unsaveListing = async (userId, listingId) => {
  const removed = await SavedListing.findOneAndDelete({
    user: userId,
    listing: listingId
  });
  if (!removed) {
    throw new AppError('SavedListingNotFound', 404);
  }
  return removed;
};

exports.moveToFolder = async (userId, listingId, folderId) => {
  if (folderId) {
    const folder = await Folder.findOne({ _id: folderId, user: userId });
    if (!folder) {
      throw new AppError('FolderNotFound', 404);
    }
  }

  const saved = await SavedListing.findOneAndUpdate(
    { user: userId, listing: listingId },
    { folder: folderId || null },
    { new: true }
  ).populate('listing');

  if (!saved) {
    throw new AppError('SavedListingNotFound', 404);
  }

  const data = saved.toObject();
  data.listing = sanitizeListing(data.listing);
  return data;
};
