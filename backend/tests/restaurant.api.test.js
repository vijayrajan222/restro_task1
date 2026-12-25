const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

process.env.NODE_ENV = 'test';

const app = require('../src/app');
const db = require('../src/models');

const sampleRestaurants = [
  {
    id: 1,
    name: 'Saffron Courtyard',
    address: '42 MG Road, Bengaluru, KA 560038',
    contact: '+91 80 4123 7890',
    email: 'hello@saffroncourtyard.in',
    cuisine: 'Indian',
    description: 'Contemporary Indian dining.',
    rating: '4.6',
  },
  {
    id: 2,
    name: 'Trattoria Verona',
    address: '118 Church Street, Bengaluru, KA 560001',
    contact: '+91 80 4567 2345',
    email: 'hello@trattoriaverona.com',
    cuisine: 'Italian',
    description: 'Artisan pasta and pizza.',
    rating: '4.5',
  },
];

describe('Restaurant API CRUD endpoints', () => {
  let originals;

  beforeEach(() => {
    originals = {
      findAll: db.Restaurant.findAll,
      findByPk: db.Restaurant.findByPk,
      create: db.Restaurant.create,
    };
  });

  afterEach(() => {
    db.Restaurant.findAll = originals.findAll;
    db.Restaurant.findByPk = originals.findByPk;
    db.Restaurant.create = originals.create;
  });

  it('GET /api/health returns 200 ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/restaurants returns all restaurants', async () => {
    db.Restaurant.findAll = async () => sampleRestaurants;

    const res = await request(app).get('/api/restaurants');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.count, 2);
    assert.equal(res.body.data[0].name, 'Saffron Courtyard');
  });

  it('GET /api/restaurants passes search and cuisine filters to Sequelize', async () => {
    let capturedOptions;
    db.Restaurant.findAll = async (options) => {
      capturedOptions = options;
      return [sampleRestaurants[1]];
    };

    const res = await request(app).get('/api/restaurants?search=Verona&cuisine=Italian');
    assert.equal(res.status, 200);
    assert.equal(res.body.count, 1);
    assert.ok(capturedOptions.where);
    assert.ok(capturedOptions.where.cuisine);
  });

  it('GET /api/restaurants/:id returns 404 when not found', async () => {
    db.Restaurant.findByPk = async () => null;

    const res = await request(app).get('/api/restaurants/999');
    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });

  it('GET /api/restaurants/:id rejects invalid IDs with 400', async () => {
    const res = await request(app).get('/api/restaurants/abc');
    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
  });

  it('GET /api/restaurants/:id returns matching restaurant', async () => {
    db.Restaurant.findByPk = async (id) => sampleRestaurants.find((r) => r.id === id) || null;

    const res = await request(app).get('/api/restaurants/1');
    assert.equal(res.status, 200);
    assert.equal(res.body.data.name, 'Saffron Courtyard');
  });

  it('POST /api/restaurants creates a new restaurant', async () => {
    let capturedPayload;
    db.Restaurant.create = async (payload) => {
      capturedPayload = payload;
      return { id: 3, ...payload };
    };

    const res = await request(app).post('/api/restaurants').send({
      name: '  Kuro Ramen Bar  ',
      address: '17 Lavelle Road, Bengaluru',
      contact: '+91 80 4890 1122',
      email: 'info@kuroramen.jp',
      cuisine: 'Japanese',
      rating: 4.7,
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(capturedPayload.name, 'Kuro Ramen Bar');
    assert.equal(res.body.data.id, 3);
  });

  it('POST /api/restaurants validates required fields and contact format', async () => {
    const res = await request(app).post('/api/restaurants').send({
      name: 'A',
      address: '12',
      contact: 'invalid-phone!',
      email: 'not-an-email',
      rating: 7,
    });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.ok(Array.isArray(res.body.errors));
    const fields = res.body.errors.map((e) => e.field);
    assert.ok(fields.includes('name'));
    assert.ok(fields.includes('address'));
    assert.ok(fields.includes('contact'));
    assert.ok(fields.includes('email'));
    assert.ok(fields.includes('rating'));
  });

  it('PUT /api/restaurants/:id updates an existing restaurant', async () => {
    const record = {
      ...sampleRestaurants[0],
      async update(payload) {
        Object.assign(this, payload);
        return this;
      },
    };
    db.Restaurant.findByPk = async () => record;

    const res = await request(app).put('/api/restaurants/1').send({
      name: 'Saffron Courtyard Grand',
      address: '42 MG Road, Indiranagar, Bengaluru',
      contact: '+91 80 4123 0000',
      cuisine: 'Indian',
      rating: 4.8,
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.name, 'Saffron Courtyard Grand');
    assert.equal(res.body.data.contact, '+91 80 4123 0000');
  });

  it('DELETE /api/restaurants/:id deletes an existing restaurant', async () => {
    let destroyed = false;
    const record = {
      ...sampleRestaurants[0],
      async destroy() {
        destroyed = true;
      },
    };
    db.Restaurant.findByPk = async () => record;

    const res = await request(app).delete('/api/restaurants/1');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(destroyed, true);
    assert.equal(res.body.data.id, 1);
  });

  it('returns 404 for unknown API routes', async () => {
    const res = await request(app).get('/api/unknown');
    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });
});
