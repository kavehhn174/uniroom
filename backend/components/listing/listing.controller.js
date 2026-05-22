const { success } = require('../../utils/response');
const listingService = require('./listing.service');

exports.getPublicListings = async (req, res, next) => {
  try {
    const data = await listingService.getPublicListings(req.query);
    res.json(success(data, 'Listings fetched'));
  } catch (error) {
    next(error);
  }
};

exports.getPublicListingById = async (req, res, next) => {
  try {
    const listing = await listingService.getPublicListingById(req.params.id);
    res.json(success(listing, 'Listing fetched'));
  } catch (error) {
    next(error);
  }
};

exports.createListing = async (req, res, next) => {
  try {
    const listing = await listingService.createListing(req.user.id, req.body);
    res.status(201).json(success(listing, 'Listing created', 201));
  } catch (error) {
    next(error);
  }
};

exports.updateListing = async (req, res, next) => {
  try {
    const listing = await listingService.updateListing(
      req.params.id,
      req.user.id,
      req.body
    );
    res.json(success(listing, 'Listing updated'));
  } catch (error) {
    next(error);
  }
};

exports.deleteListing = async (req, res, next) => {
  try {
    const listing = await listingService.deleteListing(
      req.params.id,
      req.user.id
    );
    res.json(success(listing, 'Listing deleted'));
  } catch (error) {
    next(error);
  }
};

exports.getMyListings = async (req, res, next) => {
  try {
    const listings = await listingService.getMyListings(req.user.id);
    res.json(success(listings, 'Listings fetched'));
  } catch (error) {
    next(error);
  }
};

exports.adminCreate = async (req, res, next) => {
  try {
    const listing = await listingService.createListingAsAdmin(req.body);
    res.status(201).json(success(listing, 'Listing created', 201));
  } catch (error) {
    next(error);
  }
};

exports.adminUpdate = async (req, res, next) => {
  try {
    const listing = await listingService.adminUpdate(req.params.id, req.body);
    res.json(success(listing, 'Listing updated'));
  } catch (error) {
    next(error);
  }
};

exports.adminDelete = async (req, res, next) => {
  try {
    const listing = await listingService.adminDelete(req.params.id);
    res.json(success(listing, 'Listing deleted'));
  } catch (error) {
    next(error);
  }
};

exports.adminGetAll = async (req, res, next) => {
  try {
    const data = await listingService.adminGetAll(req.query.page, req.query.limit);
    res.json(success(data, 'Listings fetched'));
  } catch (error) {
    next(error);
  }
};
