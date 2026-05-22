const express = require('express');
const auth = require('../../middlewares/auth.middleware');
const { uploadImage } = require('../../utils/upload');
const controller = require('./file.controller');

const router = express.Router();

/**
 * @swagger
 * /files/upload:
 *   post:
 *     summary: Upload image
 *     description: Upload an image file.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: File uploaded
 *       422:
 *         description: Validation error
 */
router.post('/upload', auth, uploadImage.single('image'), controller.upload);

module.exports = router;
