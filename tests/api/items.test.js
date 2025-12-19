const request = require('supertest');
const { app, ITEMS } = require('../../src/server');

describe('GET /api/items', () => {
  it('returns all items when no query is provided', async () => {
    const res = await request(app).get('/api/items');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('items');
    expect(res.body.items).toEqual(ITEMS);
  });

  it('filters items by query (case-insensitive, substring match)', async () => {
    const res = await request(app).get('/api/items').query({ query: 'an' });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('items');
    // "Banana" contains "an"
    expect(res.body.items).toContain('Banana');
    // "Apple" does not contain "an"
    expect(res.body.items).not.toContain('Apple');
  });
});
