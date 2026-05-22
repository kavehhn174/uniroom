const express = require('express');
const auth = require('../../middlewares/auth.middleware');
const validate = require('../../middlewares/validate.middleware');
const controller = require('./savedListing.controller');
const validators = require('./savedListing.validator');

const router = express.Router();

/**
 * @swagger
 * /saved-listings:
 *   get:
 *     summary: Get saved listings
 *     description: Get all saved listings for the current user.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Saved listings fetched
 */
router.get('/', auth, controller.getAll);

/**
 * @swagger
 * /saved-listings/{listingId}:
 *   post:
 *     summary: Save listing
 *     description: Save a listing for the current user.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: listingId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Listing saved
 */
router.post('/:listingId', auth, controller.saveListing);

/**
 * @swagger
 * /saved-listings/{listingId}:
 *   delete:
 *     summary: Unsave listing
 *     description: Remove saved listing.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: listingId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Listing unsaved
 */
router.delete('/:listingId', auth, controller.unsaveListing);

/**
 * @swagger
 * /saved-listings/{listingId}/folder:
 *   patch:
 *     summary: Move saved listing to folder
 *     description: Assigns or clears folder for saved listing.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: listingId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               folderId:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Saved listing updated
 *       422:
 *         description: Validation error
 */
router.patch(
  '/:listingId/folder',
  auth,
  validate(validators.updateFolderSchema),
  controller.moveToFolder
);

module.exports = router;
