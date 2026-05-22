const request = require('supertest');
const app = require('../../app');
const Listing = require('../../components/listing/listing.model');
const { createUser, createTokenForUser } = require('../helpers/userFactory');

const listingPayload = {
  type: 'room',
  area: 20,
  rentPrice: 500,
  isAllInclusive: true,
  hasResidenza: true,
  hasPrivateBathroom: true,
  city: 'Bologna',
  neighborhood: 'Centro',
  street: 'Via Zamboni',
  totalPeopleInHouse: 3,
  peopleInRoom: 1,
  availabilityDate: new Date().toISOString(),
  hasAgencyFee: false,
  depositAmount: 500,
  description: 'Nice room',
  contactDetails: { email: 'owner@test.com' }
};

describe('Listing endpoints', () => {
  it('creates a listing successfully', async () => {
    const user = await createUser({ isEmailVerified: true });
    const token = createTokenForUser(user);

    const res = await request(app)
      .post('/api/v1/listings/user/create')
      .set('Authorization', `Bearer ${token}`)
      .send(listingPayload);

    expect(res.status).toBe(201);
    expect(res.body.data.owner).toBeDefined();
  });

  it('fails validation on missing required fields', async () => {
    const user = await createUser({ isEmailVerified: true });
    const token = createTokenForUser(user);

    const res = await request(app)
      .post('/api/v1/listings/user/create')
      .set('Authorization', `Bearer ${token}`)
      .send({ rentPrice: 400 });

    expect(res.status).toBe(422);
  });

  it('rejects unauthenticated listing creation', async () => {
    const res = await request(app)
      .post('/api/v1/listings/user/create')
      .send(listingPayload);

    expect(res.status).toBe(401);
  });

  it('prevents non-owners from updating listing', async () => {
    const owner = await createUser({ isEmailVerified: true });
    const otherUser = await createUser({ email: 'other@test.com' });
    const listing = await Listing.create({
      ...listingPayload,
      owner: owner.id,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });

    const token = createTokenForUser(otherUser);
    const res = await request(app)
      .patch(`/api/v1/listings/user/${listing.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ rentPrice: 600 });

    expect(res.status).toBe(403);
  });

  it('filters public listings with AND logic on query params', async () => {
    const owner = await createUser({ isEmailVerified: true });
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await Listing.insertMany([
      {
        ...listingPayload,
        owner: owner.id,
        expiresAt,
        status: 'active',
        rentPrice: 400,
        type: 'room',
        isAllInclusive: true,
        neighborhood: 'Centro'
      },
      {
        ...listingPayload,
        owner: owner.id,
        expiresAt,
        status: 'active',
        rentPrice: 800,
        type: 'house',
        isAllInclusive: false,
        approximateBillsCost: 90,
        neighborhood: 'San Donato'
      }
    ]);

    const res = await request(app).get(
      '/api/v1/listings?type=room&maxPrice=500&isAllInclusive=true&neighborhood=Centro'
    );

    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(1);
    expect(res.body.data.data[0].rentPrice).toBe(400);
    expect(res.body.data.facets).toBeDefined();
    expect(res.body.data.facets.bounds.rentPrice).toBeDefined();
  });

  it('enforces max 3 active listings per user', async () => {
    const user = await createUser({ isEmailVerified: true });
    const token = createTokenForUser(user);

    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await Listing.insertMany([
      { ...listingPayload, owner: user.id, expiresAt },
      { ...listingPayload, owner: user.id, expiresAt },
      { ...listingPayload, owner: user.id, expiresAt }
    ]);

    const res = await request(app)
      .post('/api/v1/listings/user/create')
      .set('Authorization', `Bearer ${token}`)
      .send(listingPayload);

    expect(res.status).toBe(400);
  });
});
