const cron = require('node-cron');
const Listing = require('../components/listing/listing.model');
const User = require('../components/user/user.model');

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const calculateLiveDays = (listing) => {
  if (listing.liveDaysUsed && listing.liveDaysUsed > 0) {
    return listing.liveDaysUsed;
  }
  const createdAt = listing.createdAt || new Date();
  const expiresAt = listing.expiresAt || new Date();
  const diff = Math.max(1, Math.ceil((expiresAt - createdAt) / MS_PER_DAY));
  return Math.min(30, diff);
};

const expireListings = async () => {
  const now = new Date();
  const listings = await Listing.find({
    status: 'active',
    expiresAt: { $lte: now }
  });

  for (const listing of listings) {
    const liveDaysUsed = calculateLiveDays(listing);
    const result = await Listing.updateOne(
      { _id: listing._id, status: 'active' },
      { status: 'expired', liveDaysUsed }
    );
    if (result.modifiedCount > 0) {
      await User.updateOne(
        { _id: listing.owner },
        { $inc: { totalLiveDays: liveDaysUsed } }
      );
    }
  }
};

module.exports = () => {
  cron.schedule('0 0 * * *', expireListings);
};
