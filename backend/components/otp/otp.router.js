const express = require('express');
const controller = require('./otp.controller');

const router = express.Router();

router.all('*', controller.notImplemented);

module.exports = router;
