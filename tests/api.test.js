const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const Brewery = require('../models/Brewery');

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGODB_URI = uri;
  await mongoose.connect(uri);
  await Brewery.insertMany([
    { name: 'Test A', brewery_type: 'micro', city: 'Alpha', state: 'X', website_url: 'https://a.example.com' },
    { name: 'Test B', brewery_type: 'regional', city: 'Beta', state: 'X', website_url: 'https://b.example.com' },
    { name: 'Test C', brewery_type: 'micro', city: 'Alpha', state: 'Y', website_url: 'https://c.example.com' }
  ]);
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

describe('CRUD: /api/breweries', () => {
  test('create -> list -> get -> update -> delete', async () => {
    const createRes = await request(app).post('/api/breweries').send({ name: 'New Brewery', city: 'Gamma', state: 'Z' });
    expect(createRes.statusCode).toBe(201);
    const id = createRes.body._id;

    const listRes = await request(app).get('/api/breweries');
    expect(listRes.statusCode).toBe(200);
    expect(Array.isArray(listRes.body)).toBe(true);

    const getRes = await request(app).get(`/api/breweries/${id}`);
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body.name).toBe('New Brewery');

    const updRes = await request(app).put(`/api/breweries/${id}`).send({ city: 'Delta' });
    expect(updRes.statusCode).toBe(200);
    expect(updRes.body.city).toBe('Delta');

    const delRes = await request(app).delete(`/api/breweries/${id}`);
    expect(delRes.statusCode).toBe(200);
    expect(delRes.body.ok).toBe(true);
  });
});

describe('Questions endpoints', () => {
  test('Q1 total breweries', async () => {
    const res = await request(app).get('/api/questions/q1');
    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBeGreaterThanOrEqual(3);
  });

  test('Q5 percent micro', async () => {
    const res = await request(app).get('/api/questions/q5');
    expect(res.statusCode).toBe(200);
    expect(typeof res.body.answer).toBe('string');
    expect(res.body.answer.endsWith('%')).toBe(true);
  });
});
