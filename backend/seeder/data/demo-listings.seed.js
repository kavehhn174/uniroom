const DEMO_LISTINGS = [
  {
    type: 'room',
    area: 14,
    rentPrice: 550,
    isAllInclusive: true,
    hasResidenza: true,
    hasPrivateBathroom: true,
    neighborhood: 'Navigli',
    street: 'Via Vigevano 12',
    location: { type: 'Point', coordinates: [9.1745, 45.4521] },
    totalPeopleInHouse: 3,
    peopleInRoom: 1,
    hasAgencyFee: false,
    depositAmount: 550,
    description:
      'Bright single room in a shared flat near Navigli. All bills included, fast Wi‑Fi, washing machine.'
  },
  {
    type: 'room',
    area: 11,
    rentPrice: 480,
    isAllInclusive: false,
    approximateBillsCost: 80,
    hasResidenza: false,
    hasPrivateBathroom: false,
    neighborhood: 'Porta Romana',
    street: 'Corso Lodi 45',
    location: { type: 'Point', coordinates: [9.2112, 45.4489] },
    totalPeopleInHouse: 4,
    peopleInRoom: 2,
    hasAgencyFee: true,
    depositAmount: 960,
    description:
      'Double room for two students, 5 min from M3 Porta Romana. Quiet building, shared kitchen and living room.'
  },
  {
    type: 'house',
    area: 72,
    rentPrice: 1450,
    isAllInclusive: false,
    approximateBillsCost: 120,
    hasResidenza: true,
    hasPrivateBathroom: true,
    neighborhood: 'Isola',
    street: 'Via Thaon di Revel 8',
    location: { type: 'Point', coordinates: [9.1898, 45.4867] },
    totalPeopleInHouse: 2,
    peopleInRoom: 2,
    hasAgencyFee: false,
    depositAmount: 2900,
    description:
      'Entire 2-bedroom apartment in Isola, unfurnished option available. Balcony, elevator, bike storage.'
  },
  {
    type: 'room',
    area: 16,
    rentPrice: 620,
    isAllInclusive: true,
    hasResidenza: false,
    hasPrivateBathroom: true,
    neighborhood: 'Lambrate',
    street: 'Via Ventura 3',
    location: { type: 'Point', coordinates: [9.2361, 45.4834] },
    totalPeopleInHouse: 2,
    peopleInRoom: 1,
    hasAgencyFee: false,
    depositAmount: 620,
    description:
      'Large room with ensuite bathroom in a 2-person flat. Perfect for Politecnico students.'
  },
  {
    type: 'room',
    area: 10,
    rentPrice: 420,
    isAllInclusive: false,
    approximateBillsCost: 65,
    hasResidenza: false,
    hasPrivateBathroom: false,
    neighborhood: 'Bicocca',
    street: 'Piazza dell\'Ateneo Nuovo 1',
    location: { type: 'Point', coordinates: [9.2145, 45.5182] },
    totalPeopleInHouse: 5,
    peopleInRoom: 1,
    hasAgencyFee: false,
    depositAmount: 420,
    description: 'Budget-friendly room close to Università Bicocca. Metro M5 nearby.'
  },
  {
    type: 'house',
    area: 55,
    rentPrice: 1100,
    isAllInclusive: true,
    hasResidenza: true,
    hasPrivateBathroom: true,
    neighborhood: 'Città Studi',
    street: 'Via Celoria 18',
    location: { type: 'Point', coordinates: [9.2278, 45.4781] },
    totalPeopleInHouse: 3,
    peopleInRoom: 3,
    hasAgencyFee: true,
    depositAmount: 2200,
    description:
      'Shared house for three students near Politecnico. All inclusive, agency fee applies.'
  }
];

const buildDemoListings = (ownerId) => {
  const availabilityBase = new Date();
  availabilityBase.setDate(availabilityBase.getDate() + 7);

  return DEMO_LISTINGS.map((listing, index) => {
    const availabilityDate = new Date(availabilityBase);
    availabilityDate.setDate(availabilityDate.getDate() + index * 5);

    return {
      ...listing,
      city: 'Milan',
      owner: ownerId,
      availabilityDate,
      contactDetails: {
        phone: '+39 333 1234567',
        email: 'demo@uniroom.it'
      },
      status: 'active',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      liveDaysUsed: 0,
      views: 12 + index * 7
    };
  });
};

module.exports = {
  buildDemoListings
};
