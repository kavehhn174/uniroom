const request = require('supertest');
const app = require('../../app');
const { createUser, createTokenForUser } = require('../helpers/userFactory');

const listingPayload = {
  type: 'room',
  rentPrice: 450,
  isAllInclusive: true,
  hasPrivateBathroom: true,
  totalPeopleInHouse: 2,
  peopleInRoom: 1,
  availabilityDate: new Date().toISOString()
};

describe('User endpoints', () => {
  it('returns the current user profile', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    const res = await request(app)
      .get('/api/v1/users/get-self')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(user.email);
  });

  it('fails validation on empty update', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    const res = await request(app)
      .patch('/api/v1/users/update-self')
      .set('Authorization', `Bearer ${token}`)
      .send({});

    expect(res.status).toBe(422);
  });

  it('rejects unauthenticated access', async () => {
    const res = await request(app).get('/api/v1/users/get-self');
    expect(res.status).toBe(401);
  });

  it('rejects admin routes for non-admin users', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    const res = await request(app)
      .get('/api/v1/users/admin/get-all')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
  });

  it('prevents listing creation for unverified email', async () => {
    const user = await createUser({ isEmailVerified: false });
    const token = createTokenForUser(user);

    const res = await request(app)
      .post('/api/v1/listings/user/create')
      .set('Authorization', `Bearer ${token}`)
      .send(listingPayload);

    expect(res.status).toBe(403);
  });
});
