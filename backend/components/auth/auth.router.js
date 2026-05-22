const express = require('express');
const validate = require('../../middlewares/validate.middleware');
const auth = require('../../middlewares/auth.middleware');
const controller = require('./auth.controller');
const validators = require('./auth.validator');

const router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register user
 *     description: Register with email and password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               displayName:
 *                 type: string
 *     responses:
 *       201:
 *         description: Registered
 *       422:
 *         description: Validation error
 */
router.post(
  '/register',
  validate(validators.registerSchema),
  controller.register
);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login
 *     description: Login and receive JWT tokens.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Logged in
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', validate(validators.loginSchema), controller.login);

/**
 * @swagger
 * /auth/verify-email:
 *   post:
 *     summary: Verify email
 *     description: Verify email using OTP.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - code
 *             properties:
 *               email:
 *                 type: string
 *               code:
 *                 type: string
 *     responses:
 *       200:
 *         description: Email verified
 *       400:
 *         description: Invalid code
 */
router.post(
  '/verify-email',
  validate(validators.verifyEmailSchema),
  controller.verifyEmail
);

/**
 * @swagger
 * /auth/resend-otp:
 *   post:
 *     summary: Resend OTP
 *     description: Resend verification code.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP resent
 */
router.post(
  '/resend-otp',
  validate(validators.resendOtpSchema),
  controller.resendOtp
);

/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     summary: Request password reset OTP
 *     description: Sends a 6-digit code if the account exists.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Reset email queued
 */
router.post(
  '/forgot-password',
  validate(validators.forgotPasswordSchema),
  controller.requestPasswordReset
);

/**
 * @swagger
 * /auth/resend-password-reset:
 *   post:
 *     summary: Resend password reset OTP
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Reset code resent
 */
router.post(
  '/resend-password-reset',
  validate(validators.resendPasswordResetSchema),
  controller.resendPasswordResetOtp
);

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     summary: Reset password with OTP
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - code
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               code:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password updated
 *       400:
 *         description: Invalid or expired code
 */
router.post(
  '/reset-password',
  validate(validators.resetPasswordSchema),
  controller.resetPassword
);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout
 *     description: Blacklists access token in Redis.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out
 *       401:
 *         description: Unauthorized
 */
router.post('/logout', auth, controller.logout);

/**
 * @swagger
 * /auth/google:
 *   get:
 *     summary: Google OAuth stub
 *     description: Not implemented.
 *     responses:
 *       501:
 *         description: Not Implemented
 */
router.get('/google', controller.googleStub);

/**
 * @swagger
 * /auth/google/callback:
 *   get:
 *     summary: Google OAuth callback stub
 *     description: Not implemented.
 *     responses:
 *       501:
 *         description: Not Implemented
 */
router.get('/google/callback', controller.googleStub);

module.exports = router;
