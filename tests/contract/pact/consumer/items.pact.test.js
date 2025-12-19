const path = require('path');
const { Pact } = require('@pact-foundation/pact');
const axios = require('axios');

// Simple consumer function that calls the provider
async function fetchItems(baseUrl, query) {
  const response = await axios.get(`${baseUrl}/api/items`, {
    params: query ? { query } : {},
  });
  return response.data;
}

describe('Pact consumer test for Items API', () => {
  const provider = new Pact({
    consumer: 'search-ui',
    provider: 'items-api',
    port: 1234,
    log: path.resolve(process.cwd(), 'pact/logs', 'pact.log'),
    dir: path.resolve(process.cwd(), 'pacts'),
    logLevel: 'warn',
  });

  beforeAll(() => provider.setup());
  afterAll(() => provider.finalize());

  describe('when a request for filtered items is made', () => {
    beforeAll(() => {
      return provider.addInteraction({
        state: 'items exist',
        uponReceiving: 'a request for items containing "an"',
        withRequest: {
          method: 'GET',
          path: '/api/items',
          query: { query: 'an' },
        },
        willRespondWith: {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: {
            items: ['Banana'],
          },
        },
      });
    });

    it('returns the expected items according to the contract', async () => {
      const baseUrl = provider.mockService.baseUrl;
      const data = await fetchItems(baseUrl, 'an');

      expect(data).toHaveProperty('items');
      expect(data.items).toContain('Banana');
      expect(data.items).not.toContain('Apple');
    });

    afterEach(() => provider.verify());
  });
});
