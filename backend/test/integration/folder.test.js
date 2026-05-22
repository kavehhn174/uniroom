const request = require('supertest');
const app = require('../../app');
const { createUser, createTokenForUser } = require('../helpers/userFactory');
const Folder = require('../../components/folder/folder.model');

describe('Folder endpoints', () => {
  it('creates a folder successfully', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    const res = await request(app)
      .post('/api/v1/folders')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Favorites' });

    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe('Favorites');
  });

  it('fails validation when name is missing', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    const res = await request(app)
      .post('/api/v1/folders')
      .set('Authorization', `Bearer ${token}`)
      .send({});

    expect(res.status).toBe(422);
  });

  it('rejects unauthenticated folder access', async () => {
    const res = await request(app).get('/api/v1/folders');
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

  it('enforces max 5 folders per user', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    await Folder.insertMany([
      { user: user.id, name: 'One' },
      { user: user.id, name: 'Two' },
      { user: user.id, name: 'Three' },
      { user: user.id, name: 'Four' },
      { user: user.id, name: 'Five' }
    ]);

    const res = await request(app)
      .post('/api/v1/folders')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Six' });

    expect(res.status).toBe(400);
  });
});
