const mongoose = require('mongoose');
const app = require('./app');
const config = require('./config/index');
const startListingExpiryJob = require('./jobs/listingExpiry.job');

const startServer = async () => {
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(config.mongoUri);
    app.listen(config.port, () => {
      // eslint-disable-next-line no-console
      console.log(`Uniroom API running on port ${config.port}`);
    });
    startListingExpiryJob();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
