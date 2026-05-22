const Permission = require('./permission.model');

exports.getAll = async () => Permission.find();
