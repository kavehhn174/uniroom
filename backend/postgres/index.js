const knex = require('knex');
const config = require('../config/index');

const db = knex({
  client: 'pg',
  connection: {
    host: config.postgres.host,
    port: config.postgres.port,
    database: config.postgres.database,
    user: config.postgres.user,
    password: config.postgres.password
  },
  pool: { min: 0, max: 10 }
});

module.exports = db;
