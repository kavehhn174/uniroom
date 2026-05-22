const AdminAlert = require('./adminAlert.model');

exports.getAll = async () => AdminAlert.find();
