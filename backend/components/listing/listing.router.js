const express = require('express');
const auth = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');
const validate = require('../../middlewares/validate.middleware');
const controller = require('./listing.controller');
const validators = require('./listing.validator');

const router = express.Router();

/**
 * @swagger
 * /listings:
 *   get:
 *     summary: Get public listings
 *     description: Returns paginated active listings with filters.
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: isAllInclusive
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: hasResidenza
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: hasPrivateBathroom
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: neighborhood
 *         schema:
 *           type: string
 *       - in: query
 *         name: availableFrom
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: peopleInRoom
 *         schema:
 *           type: number
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Listings fetched
 */
router.get('/', validate(validators.querySchema, 'query'), controller.getPublicListings);

/**
 * @swagger
 * /listings/user/create:
 *   post:
 *     summary: Create listing
 *     description: User creates a listing.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ListingSchema'
 *     responses:
 *       201:
 *         description: Listing created
 *       401:
 *         description: Unauthorized
 *       422:
 *         description: Validation error
 */
router.post(
  '/user/create',
  auth,
  validate(validators.createSchema),
  controller.createListing
);

/**
 * @swagger
 * /listings/user/{id}:
 *   patch:
 *     summary: Update own listing
 *     description: User updates their listing.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Listing updated
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.patch(
  '/user/:id',
  auth,
  validate(validators.updateSchema),
  controller.updateListing
);

/**
 * @swagger
 * /listings/user/{id}:
 *   delete:
 *     summary: Delete own listing
 *     description: User deletes their listing.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Listing deleted
 *       401:
 *         description: Unauthorized
 */
router.delete('/user/:id', auth, controller.deleteListing);

/**
 * @swagger
 * /listings/user/my-listings:
 *   get:
 *     summary: Get my listings
 *     description: Get listings for current user.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Listings fetched
 *       401:
 *         description: Unauthorized
 */
router.get('/user/my-listings', auth, controller.getMyListings);

/**
 * @swagger
 * /listings/admin/create:
 *   post:
 *     summary: Admin create listing
 *     description: Admin creates listing for any user.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Listing created
 *       403:
 *         description: Forbidden
 */
router.post(
  '/admin/create',
  auth,
  requireRole('admin'),
  validate(validators.adminCreateSchema),
  controller.adminCreate
);

/**
 * @swagger
 * /listings/admin/{id}:
 *   patch:
 *     summary: Admin update listing
 *     description: Admin updates any listing.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Listing updated
 */
router.patch(
  '/admin/:id',
  auth,
  requireRole('admin'),
  validate(validators.updateSchema),
  controller.adminUpdate
);

/**
 * @swagger
 * /listings/admin/{id}:
 *   delete:
 *     summary: Admin delete listing
 *     description: Admin deletes any listing.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Listing deleted
 */
router.delete('/admin/:id', auth, requireRole('admin'), controller.adminDelete);

/**
 * @swagger
 * /listings/admin/get-all:
 *   get:
 *     summary: Admin get all listings
 *     description: Admin lists all listings.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Listings fetched
 */
router.get(
  '/admin/get-all',
  auth,
  requireRole('admin'),
  validate(validators.querySchema, 'query'),
  controller.adminGetAll
);

/**
 * @swagger
 * /listings/{id}:
 *   get:
 *     summary: Get listing by ID
 *     description: Returns a single active listing.
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Listing fetched
 *       404:
 *         description: Not found
 */
router.get('/:id', controller.getPublicListingById);

module.exports = router;
