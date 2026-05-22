const mongoose = require('mongoose');
const config = require('../config/index');
const Role = require('../components/role/role.model');
const User = require('../components/user/user.model');
const Listing = require('../components/listing/listing.model');
const { DEMO_USER, buildUsers } = require('./data/users.seed');
const { buildListings } = require('./data/listings.seed');
const { buildDemoListings } = require('./data/demo-listings.seed');

const seed = async () => {
  await mongoose.connect(config.mongoUri);

  const isFresh = process.argv.includes('--fresh');
  if (isFresh) {
    await Promise.all([
      Role.deleteMany(),
      User.deleteMany(),
      Listing.deleteMany()
    ]);
  } else {
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      // eslint-disable-next-line no-console
      console.log('Seed skipped: existing data found. Use --fresh to reseed.');
      await mongoose.disconnect();
      process.exit(0);
    }
  }

  const roles = await Role.insertMany([{ name: 'admin' }, { name: 'user' }]);
  const admin = await User.create({
    email: 'admin@uniroom.it',
    password: 'Password123!',
    isEmailVerified: true,
    displayName: 'Uniroom Admin',
    role: 'admin',
    tier: 'free',
    totalLiveDays: 0,
    isActive: true
  });

  const demoUser = await User.create(DEMO_USER);
  const users = await User.create(buildUsers());
  const listings = [
    ...buildDemoListings(demoUser._id),
    ...buildListings(users)
  ];
  await Listing.insertMany(listings);

  // eslint-disable-next-line no-console
  console.log(`Seeded roles: ${roles.length}, users: ${users.length + 2}, listings: ${listings.length}`);
  // eslint-disable-next-line no-console
  console.log('\nSample logins (password for all: Password123!):');
  // eslint-disable-next-line no-console
  console.log('  demo@uniroom.it  — regular user with curated browse cards');
  // eslint-disable-next-line no-console
  console.log('  admin@uniroom.it — admin account');
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Seeding failed:', error);
  process.exit(1);
});
