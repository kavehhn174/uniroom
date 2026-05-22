const express = require('express');
const auth = require('../../middlewares/auth.middleware');
const validate = require('../../middlewares/validate.middleware');
const controller = require('./folder.controller');
const validators = require('./folder.validator');

const router = express.Router();

/**
 * @swagger
 * /folders:
 *   get:
 *     summary: Get folders
 *     description: List folders for current user.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Folders fetched
 */
router.get('/', auth, controller.getAll);

/**
 * @swagger
 * /folders:
 *   post:
 *     summary: Create folder
 *     description: Create a folder (max 5).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Folder created
 *       400:
 *         description: Limit reached
 */
router.post('/', auth, validate(validators.createSchema), controller.create);

/**
 * @swagger
 * /folders/{id}:
 *   patch:
 *     summary: Rename folder
 *     description: Update folder name.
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
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Folder updated
 */
router.patch('/:id', auth, validate(validators.updateSchema), controller.update);

/**
 * @swagger
 * /folders/{id}:
 *   delete:
 *     summary: Delete folder
 *     description: Delete folder and clear saved listing folder associations.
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
 *         description: Folder deleted
 */
router.delete('/:id', auth, controller.remove);

module.exports = router;
