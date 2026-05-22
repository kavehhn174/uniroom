const Listing = require('./listing.model');
const User = require('../user/user.model');
const AppError = require('../../globalErrorHandler/AppError');
const {
  buildListingMatch,
  computeFacets,
  mapFacetsForResponse
} = require('./listing.filters');

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const sanitizeListing = (listing) => {
  if (!listing) return null;
  const data = listing.toObject ? listing.toObject() : { ...listing };
  if (data.owner && data.owner.sharePhoneNumber === false) {
    delete data.owner.phoneNumber;
  }
  if (data.owner && data.owner.password) {
    delete data.owner.password;
  }
  return data;
};

exports.getPublicListings = async (query) => {
  const filters = buildListingMatch(query);
  const sortBy = query.sortBy || 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;
  const page = query.page || 1;
  const limit = query.limit || 20;
  const skip = (page - 1) * limit;
  const includeFacets = query.includeFacets !== false;

  const listingsPromise = Listing.find(filters)
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limit)
    .populate('owner');

  const [listings, total, facetsRaw] = await Promise.all([
    listingsPromise,
    Listing.countDocuments(filters),
    includeFacets ? computeFacets(Listing, query) : null
  ]);

  const result = {
    data: listings.map(sanitizeListing),
    page,
    limit,
    total
  };

  if (facetsRaw) {
    result.facets = mapFacetsForResponse(facetsRaw);
  }

  return result;
};

exports.getPublicListingById = async (listingId) => {
  const listing = await Listing.findOne({
    _id: listingId,
    status: 'active',
    expiresAt: { $gt: new Date() }
  }).populate('owner');
  if (!listing) {
    throw new AppError('ListingNotFound', 404);
  }
  return sanitizeListing(listing);
};

exports.createListing = async (userId, payload) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('UserNotFound', 404, { userId });
  }
  if (!user.isEmailVerified) {
    throw new AppError('EmailNotVerified', 403);
  }

  const activeCount = await Listing.countDocuments({
    owner: userId,
    status: 'active'
  });
  if (activeCount >= 3) {
    throw new AppError('ListingLimitReached', 400);
  }

  if (user.tier === 'free') {
    // TODO: paid tier logic will adjust quota limits
    if (user.totalLiveDays + 30 > 90) {
      throw new AppError('LiveDaysLimitReached', 400);
    }
  }

  const expiresAt = new Date(Date.now() + THIRTY_DAYS_MS);
  const listing = await Listing.create({
    ...payload,
    owner: userId,
    expiresAt
  });

  const populated = await listing.populate('owner');
  return sanitizeListing(populated);
};

exports.createListingAsAdmin = async (payload) => {
  if (!payload.owner) {
    throw new AppError('OwnerRequired', 422);
  }
  const owner = await User.findById(payload.owner);
  if (!owner) {
    throw new AppError('UserNotFound', 404, { userId: payload.owner });
  }

  const expiresAt = new Date(Date.now() + THIRTY_DAYS_MS);
  const listing = await Listing.create({ ...payload, expiresAt });
  const populated = await listing.populate('owner');
  return sanitizeListing(populated);
};

exports.updateListing = async (listingId, userId, updates) => {
  const listing = await Listing.findById(listingId);
  if (!listing) {
    throw new AppError('ListingNotFound', 404);
  }
  if (listing.owner.toString() !== userId) {
    throw new AppError('PermissionDenied', 403);
  }

  Object.assign(listing, updates);
  await listing.save();
  const populated = await listing.populate('owner');
  return sanitizeListing(populated);
};

exports.deleteListing = async (listingId, userId) => {
  const listing = await Listing.findById(listingId);
  if (!listing) {
    throw new AppError('ListingNotFound', 404);
  }
  if (listing.owner.toString() !== userId) {
    throw new AppError('PermissionDenied', 403);
  }

  listing.status = 'deleted';
  await listing.save();
  const populated = await listing.populate('owner');
  return sanitizeListing(populated);
};

exports.getMyListings = async (userId) => {
  const listings = await Listing.find({ owner: userId }).populate('owner');
  return listings.map(sanitizeListing);
};

exports.adminUpdate = async (listingId, updates) => {
  const listing = await Listing.findByIdAndUpdate(listingId, updates, {
    new: true
  }).populate('owner');
  if (!listing) {
    throw new AppError('ListingNotFound', 404);
  }
  return sanitizeListing(listing);
};

exports.adminDelete = async (listingId) => {
  const listing = await Listing.findByIdAndUpdate(
    listingId,
    { status: 'deleted' },
    { new: true }
  ).populate('owner');
  if (!listing) {
    throw new AppError('ListingNotFound', 404);
  }
  return sanitizeListing(listing);
};

exports.adminGetAll = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  const [listings, total] = await Promise.all([
    Listing.find()
      .skip(skip)
      .limit(limit)
      .populate('owner'),
    Listing.countDocuments()
  ]);

  return {
    data: listings.map(sanitizeListing),
    page,
    limit,
    total
  };
};

exports.sanitizeListing = sanitizeListing;
