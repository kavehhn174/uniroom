const Notification = require('./notification.model');

exports.getAll = async () => Notification.find();
