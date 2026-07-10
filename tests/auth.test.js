const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/config/database');

// Configuration pour éviter les conflits de port ou d'utilisation
beforeAll(async () => {
  await sequelize.sync();
});

afterAll(async () => {
  await sequelize.close();
});

describe('Authentification API', () => {
  
  it('GET /api/health devrait retourner un statut 200', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'OK');
  });

  it('POST /api/auth/login devrait refuser un email inexistant', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nobody@recrutement.com',
        password: 'password123'
      });
    expect(res.statusCode).toEqual(401);
    expect(res.body).toHaveProperty('message', 'Email ou mot de passe incorrect.');
  });

  it('POST /api/auth/login devrait accepter les identifiants RH valides', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'rh@recrutement.com',
        password: 'rh123456'
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('role', 'RH');
  });

});
