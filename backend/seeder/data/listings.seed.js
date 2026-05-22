const { faker } = require('@faker-js/faker');

const buildListing = (ownerId) => {
  const isAllInclusive = faker.datatype.boolean();
  const availabilityDate = faker.date.soon({ days: 30 });
  return {
    owner: ownerId,
    type: faker.helpers.arrayElement(['room', 'house']),
    area: faker.number.int({ min: 10, max: 120 }),
    rentPrice: faker.number.int({ min: 250, max: 1200 }),
    isAllInclusive,
    approximateBillsCost: isAllInclusive
      ? undefined
      : faker.number.int({ min: 30, max: 150 }),
    hasResidenza: faker.datatype.boolean(),
    hasPrivateBathroom: faker.datatype.boolean(),
    city: faker.helpers.arrayElement(['Bologna', 'Milan', 'Padova', 'Turin']),
    neighborhood: faker.location.street(),
    street: faker.location.streetAddress(),
    location: {
      type: 'Point',
      coordinates: [
        Number(faker.location.longitude()),
        Number(faker.location.latitude())
      ]
    },
    totalPeopleInHouse: faker.number.int({ min: 1, max: 8 }),
    peopleInRoom: faker.number.int({ min: 1, max: 3 }),
    availabilityDate,
    hasAgencyFee: faker.datatype.boolean(),
    depositAmount: faker.number.int({ min: 0, max: 1500 }),
    description: faker.lorem.paragraph(),
    contactDetails: {
      phone: faker.phone.number(),
      email: faker.internet.email().toLowerCase()
    },
    status: 'active',
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    liveDaysUsed: 0,
    views: faker.number.int({ min: 0, max: 100 })
  };
};

const buildListings = (users) => {
  const listings = [];
  users.forEach((user) => {
    const count = faker.number.int({ min: 1, max: 3 });
    for (let i = 0; i < count; i += 1) {
      listings.push(buildListing(user._id));
    }
  });
  return listings;
};

module.exports = {
  buildListings
};
