const config = require('./config/index');

const connection = {
  host: config.postgres.host,
  port: config.postgres.port,
  database: config.postgres.database,
  user: config.postgres.user,
  password: config.postgres.password
};

module.exports = {
  development: {
    client: 'pg',
    connection,
    migrations: {
      directory: './postgres/migrations'
    }
  },
  test: {
    client: 'pg',
    connection,
    migrations: {
      directory: './postgres/migrations'
    }
  },
  production: {
    client: 'pg',
    connection,
    migrations: {
      directory: './postgres/migrations'
    }
  }
};
