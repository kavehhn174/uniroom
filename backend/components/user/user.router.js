const express = require('express');
const auth = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');
const validate = require('../../middlewares/validate.middleware');
const controller = require('./user.controller');
const validators = require('./user.validator');

const router = express.Router();

/**
 * @swagger
 * /users/get-self:
 *   get:
 *     summary: Get own profile
 *     description: Returns the authenticated user's profile.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserSchema'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/get-self', auth, controller.getSelf);

/**
 * @swagger
 * /users/update-self:
 *   patch:
 *     summary: Update own profile
 *     description: Updates the authenticated user's profile fields.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               displayName:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *               sharePhoneNumber:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Updated profile
 *       401:
 *         description: Unauthorized
 *       422:
 *         description: Validation error
 */
router.patch(
  '/update-self',
  auth,
  validate(validators.updateSelfSchema),
  controller.updateSelf
);

/**
 * @swagger
 * /users/delete-self:
 *   delete:
 *     summary: Soft delete own account
 *     description: Deactivates the authenticated user account.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Account deactivated
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete-self', auth, controller.deleteSelf);

/**
 * @swagger
 * /users/admin/get-all:
 *   get:
 *     summary: Get all users
 *     description: Admin-only paginated list of users.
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
 *         description: Users list
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get(
  '/admin/get-all',
  auth,
  requireRole('admin'),
  validate(validators.paginationSchema, 'query'),
  controller.adminGetAll
);

/**
 * @swagger
 * /users/admin/{id}:
 *   get:
 *     summary: Get user by ID
 *     description: Admin-only user lookup.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: User
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Not found
 */
router.get('/admin/:id', auth, requireRole('admin'), controller.adminGetById);

/**
 * @swagger
 * /users/admin/{id}:
 *   patch:
 *     summary: Update user
 *     description: Admin-only user update.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated user
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       422:
 *         description: Validation error
 */
router.patch(
  '/admin/:id',
  auth,
  requireRole('admin'),
  validate(validators.adminUpdateSchema),
  controller.adminUpdate
);

/**
 * @swagger
 * /users/admin/{id}:
 *   delete:
 *     summary: Deactivate user
 *     description: Admin-only user deactivation.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: User deactivated
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.delete('/admin/:id', auth, requireRole('admin'), controller.adminDelete);

module.exports = router;
