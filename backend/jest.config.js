module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/test/integration/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/test/helpers/setup.js']
};
