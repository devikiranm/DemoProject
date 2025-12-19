const path = require('path');
const { Verifier } = require('@pact-foundation/pact');
const http = require('http');
const { app } = require('../../../../src/server');

let server;
let port;

beforeAll((done) => {
  server = http.createServer(app);
  server.listen(0, () => {
    port = server.address().port;
    done();
  });
});

afterAll((done) => {
  if (server) {
    server.close(done);
  } else {
    done();
  }
});

describe('Pact provider verification for Items API', () => {
  it('validates the expectations of search-ui', async () => {
    const opts = {
      providerBaseUrl: `http://localhost:${port}`,
      pactUrls: [
        path.resolve(process.cwd(), 'pacts', 'search-ui-items-api.json'),
      ],
      provider: 'items-api',
    };

    const output = await new Verifier(opts).verifyProvider();
    // Pact v3+ returns a summary string, e.g. "finished: 0" when there are no failures
    expect(output).toContain('finished: 0');
  });
});
