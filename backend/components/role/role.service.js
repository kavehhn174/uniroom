const Role = require('./role.model');

exports.getAll = async () => Role.find();
