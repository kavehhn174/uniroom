const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');
const config = require('../config/index');

const durationToSeconds = (value) => {
  if (typeof value === 'number') {
    return value;
  }
  const match = String(value).trim().match(/^(\d+)([smhd])$/i);
  if (!match) {
    return 0;
  }
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = { s: 1, m: 60, h: 3600, d: 86400 };
  return amount * (multipliers[unit] || 1);
};

const createToken = (payload, secret, expiresIn) => {
  const jti = randomUUID();
  const token = jwt.sign({ ...payload, jti }, secret, { expiresIn });
  return { token, jti, expiresInSeconds: durationToSeconds(expiresIn) };
};

exports.createAccessToken = (payload) =>
  createToken(payload, config.jwt.accessSecret, config.jwt.accessExpiry);

exports.createRefreshToken = (payload) =>
  createToken(payload, config.jwt.refreshSecret, config.jwt.refreshExpiry);

exports.verifyAccessToken = (token) => jwt.verify(token, config.jwt.accessSecret);
exports.verifyRefreshToken = (token) => jwt.verify(token, config.jwt.refreshSecret);

exports.decodeToken = (token) => jwt.decode(token);
