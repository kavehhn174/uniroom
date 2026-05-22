const request = require('supertest');
const app = require('../../app');
const User = require('../../components/user/user.model');
const { createUser, createTokenForUser } = require('../helpers/userFactory');

describe('Auth endpoints', () => {
  it('logs in successfully with valid credentials', async () => {
    await User.create({
      email: 'login@test.com',
      password: 'Password123!',
      isEmailVerified: true,
      displayName: 'Login User'
    });

    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'login@test.com',
      password: 'Password123!'
    });

    expect(res.status).toBe(200);
    expect(res.body.data.tokens.access).toBeDefined();
  });

  it('fails validation on register with missing fields', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      email: 'missing@test.com'
    });
    expect(res.status).toBe(422);
  });

  it('rejects logout without token', async () => {
    const res = await request(app).post('/api/v1/auth/logout');
    expect(res.status).toBe(401);
  });

  it('rejects admin routes for non-admin', async () => {
    const user = await createUser();
    const token = createTokenForUser(user);

    const res = await request(app)
      .get('/api/v1/users/admin/get-all')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
  });

  it('prevents resending OTP for verified email', async () => {
    await createUser({ email: 'verified@test.com', isEmailVerified: true });
    const res = await request(app)
      .post('/api/v1/auth/resend-otp')
      .send({ email: 'verified@test.com' });
    expect(res.status).toBe(400);
  });

  it('requests password reset and resets password with OTP', async () => {
    await User.create({
      email: 'reset@test.com',
      password: 'Password123!',
      isEmailVerified: true,
      displayName: 'Reset User'
    });

    const forgotRes = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: 'reset@test.com' });

    expect(forgotRes.status).toBe(200);
    expect(forgotRes.body.data.devOtp).toHaveLength(6);

    const resetRes = await request(app)
      .post('/api/v1/auth/reset-password')
      .send({
        email: 'reset@test.com',
        code: forgotRes.body.data.devOtp,
        password: 'NewPassword456!'
      });

    expect(resetRes.status).toBe(200);

    const loginRes = await request(app).post('/api/v1/auth/login').send({
      email: 'reset@test.com',
      password: 'NewPassword456!'
    });

    expect(loginRes.status).toBe(200);
  });

  it('returns success for forgot-password even when email is unknown', async () => {
    const res = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: 'nobody@uniroom.it' });

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe('nobody@uniroom.it');
    expect(res.body.data.devOtp).toBeUndefined();
  });

  it('rejects reset with invalid OTP', async () => {
    await createUser({ email: 'badotp@test.com', isEmailVerified: true });

    const res = await request(app)
      .post('/api/v1/auth/reset-password')
      .send({
        email: 'badotp@test.com',
        code: '000000',
        password: 'NewPassword456!'
      });

    expect(res.status).toBe(400);
  });
});
