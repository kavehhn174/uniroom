const File = require('./file.model');

exports.createFile = async (payload) => File.create(payload);
