const chai = require('chai');
const expect = chai.expect;
const request = require('supertest');

const api = 'http://localhost:3000';

describe('Path Coverage Tests', function () {
  this.timeout(10000);

  it('GET /health should return status ok', async () => {
    const response = await request(api)
      .get('/health')
      .expect(200);

    expect(response.body).to.have.property('status', 'ok');
  });

  it('POST /auth/register should create a new user', async () => {
    const user = {
      username: 'tester-' + Date.now(),
      password: 'secret123'
    };

    const response = await request(api)
      .post('/auth/register')
      .send(user)
      .set('Content-Type', 'application/json')
      .expect(201);

    expect(response.body).to.have.property('id');
    expect(response.body).to.have.property('username', user.username);
  });

  it('POST /auth/login should return a JWT token', async () => {
    const response = await request(api)
      .post('/auth/login')
      .send({ username: 'alice', password: 'password1' })
      .set('Content-Type', 'application/json')
      .expect(200);

    expect(response.body).to.have.property('token').that.is.a('string');
  });

  it('POST /checkout should process checkout for authenticated user', async () => {
    const loginResponse = await request(api)
      .post('/auth/login')
      .send({ username: 'alice', password: 'password1' })
      .set('Content-Type', 'application/json')
      .expect(200);

    const token = loginResponse.body.token;

    const response = await request(api)
      .post('/checkout')
      .set('Authorization', `Bearer ${token}`)
      .send({
        paymentMethod: 'cash',
        items: [{ productId: 1, quantity: 2 }]
      })
      .set('Content-Type', 'application/json')
      .expect(200);

    expect(response.body).to.have.property('paymentMethod', 'cash');
    expect(response.body).to.have.property('discount');
    expect(response.body).to.have.property('payable');
  });
});
