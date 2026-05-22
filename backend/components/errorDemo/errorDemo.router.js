const express = require('express');
const controller = require('./errorDemo.controller');

const router = express.Router();

router.get('/users/:id', controller.getUser);
router.get('/otp-limit', controller.otpLimit);

module.exports = router;
