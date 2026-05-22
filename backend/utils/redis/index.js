const config = require('../../config/index');

const Redis =
  process.env.NODE_ENV === 'test' ? require('ioredis-mock') : require('ioredis');

const redis = new Redis({
  host: config.redis.host,
  port: config.redis.port
});

redis.on('error', (error) => {
  if (process.env.NODE_ENV !== 'test') {
    // eslint-disable-next-line no-console
    console.error('Redis error:', error);
  }
});

module.exports = redis;
