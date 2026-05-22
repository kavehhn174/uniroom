const { faker } = require('@faker-js/faker');

const DEMO_USER = {
  email: 'demo@uniroom.it',
  password: 'Password123!',
  isEmailVerified: true,
  displayName: 'Demo Student',
  phoneNumber: '+39 333 1234567',
  sharePhoneNumber: true,
  role: 'user',
  tier: 'free',
  totalLiveDays: 14,
  isActive: true
};

const buildUsers = () => {
  const users = [];
  for (let i = 0; i < 10; i += 1) {
    users.push({
      email: faker.internet.email().toLowerCase(),
      password: 'Password123!',
      isEmailVerified: true,
      displayName: faker.person.fullName(),
      phoneNumber: faker.phone.number(),
      sharePhoneNumber: faker.datatype.boolean(),
      role: 'user',
      tier: 'free',
      totalLiveDays: faker.number.int({ min: 0, max: 60 }),
      isActive: true
    });
  }
  return users;
};

module.exports = {
  DEMO_USER,
  buildUsers
};
