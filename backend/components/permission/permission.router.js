const express = require('express');
const controller = require('./permission.controller');

const router = express.Router();

router.all('*', controller.notImplemented);

module.exports = router;
