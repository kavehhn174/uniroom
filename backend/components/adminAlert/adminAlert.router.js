const express = require('express');
const controller = require('./adminAlert.controller');

const router = express.Router();

router.all('*', controller.notImplemented);

module.exports = router;
