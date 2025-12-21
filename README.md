# TestProject

Sample Node.js project showcasing a simple search web page and BDD-style end-to-end tests using **CodeceptJS** with the **Playwright** helper and **Gherkin/Cucumber-style** feature files.

GitHub repository: https://github.com/devikiranm/DemoProject

## Project structure

High-level layout:

- `src/server.js`  
  Express server that serves the search demo page and exposes a small JSON API.

- `src/public/index.html`  
  HTML page with a search input and a list of items.

- `src/public/app.js`  
  Client-side JavaScript that filters the list as the user types.

- `src/public/styles.css`  
  Basic styling for the page.

- `tests/e2e/features/search.feature`  
  Gherkin feature file describing end-to-end UI scenarios in BDD style.

- `tests/e2e/features/step_definitions/search_steps.js`  
  Step definitions implemented with CodeceptJS using the Playwright helper.

- `tests/e2e/pages/searchPage.js`  
  Page Object Model for the search UI used by the step definitions.

- `tests/api-java/`  
  Maven-based Java API tests using JUnit 5, RestAssured, Hamcrest, and Jackson.

- `tests/contract/pact/`  
  Pact consumer and provider contract tests (e.g., `tests/contract/pact/consumer/items.pact.test.js`).

- `pacts/`  
  Generated pact files used by the provider verification tests.

- `codecept.conf.js`  
  CodeceptJS configuration using the Playwright helper and Gherkin integration.

- `Jenkinsfile`  
  Jenkins pipeline definition for CI.

- `Dockerfile`  
  Docker image definition for running the app in a container.

- `.gitignore`  
  Ignores build artifacts such as `node_modules/` and `output/`.

### Directory tree

An example directory tree for this project:

```text
DemoProject/
  Dockerfile
  Jenkinsfile
  README.md
  package.json
  package-lock.json
  codecept.conf.js
  .gitignore

  tests/
    api-java/
      pom.xml
      src/
        test/
          java/
            com/
              example/
                api/
                  ItemsApiTest.java

  src/
    server.js
    public/
      index.html
      app.js
      styles.css

  tests/
    e2e/
      features/
        search.feature
        step_definitions/
          search_steps.js
      pages/
        searchPage.js

    contract/
      pact/
        consumer/
          items.pact.test.js
        provider/
          items.provider.pact.test.js

  pacts/
    search-ui-items-api.json
```

## Prerequisites

- Node.js (LTS version recommended)
- npm (comes with Node.js)
- Java 17+ (for the Java API tests)
- Maven 3.8+ (for running the `java-api-tests` module)

## Installation

From the `TestProject` directory:

```bash
npm install
```

This installs the dependencies declared in `package.json`, including:

- `express` – web server
- `codeceptjs` – BDD-style test runner
- `playwright` – browser automation (Chromium/Firefox/WebKit)

## Running the application

From the `TestProject` directory:

```bash
npm start
```

This starts the Express server on port **3000** by default.

Open the application in your browser:

- http://localhost:3000

### What the page does

- Displays a list of items: Apple, Banana, Cherry, Date, Elderberry.
- Provides a text box labeled **Search**.
- As you type, the list is filtered on the client side.
- If no items match the search term, a `No results found.` message is shown.

## API endpoint

The Express server also exposes a simple JSON API used by the demo:

- `GET /api/items`  
  Returns the list of items shown on the page.

- `GET /api/items?query=Ban`  
  Returns only items whose names contain the `query` substring (case-insensitive).

Example:

```bash
curl "http://localhost:3000/api/items?query=an"
```

Response (truncated):

```json
{
  "items": ["Banana"]
}
```

## End-to-end (e2e) tests with CodeceptJS + Playwright

The tests use:

- **CodeceptJS** as the test runner.
- **Playwright** helper for browser control.
- **Gherkin** features and step definitions for BDD.

### Page Object Model (POM)

The end-to-end tests follow a simple **Page Object Model** to keep locators and actions in one place:

- Page object: `tests/e2e/pages/searchPage.js`  
  Encapsulates selectors, user actions (open page, log in, search, switch tabs), and UI assertions.

- Step definitions: `tests/e2e/features/step_definitions/search_steps.js`  
  Gherkin steps delegate to methods on `searchPage` instead of using raw selectors.

To extend UI coverage:

- Add new locators or methods to `searchPage.js` (for example, a new tab or control).
- Reuse those methods in new or existing Gherkin step definitions in `search_steps.js`.

### Configuration

Main configuration file: `codecept.conf.js`.

Key settings:

- `helpers.Playwright.url` is set to `http://localhost:3000`.
- `tests` glob points to `./tests/e2e/features/step_definitions/*.js`.
- `gherkin.features` points to `./tests/e2e/features/*.feature`.
- `gherkin.steps` points to `./tests/e2e/features/step_definitions/*.js`.

> **Important:** The web server must be running before you start the tests.

### Starting the server for tests

In one terminal, from `TestProject`:

```bash
npm start
```

Leave this running while you execute tests.

### Running the tests (headed mode)

In another terminal, also from `TestProject`:

```bash
npm run test:e2e
```

This runs CodeceptJS with Playwright in **headed** mode (browser window visible) and prints steps.

### Running the tests (headless mode)

To run tests without opening a visible browser window:

```bash
npm run test:e2e:headless
```

This uses an environment variable (`HEADLESS=true`) so Playwright runs headless.

### Allure reports for e2e tests

The CodeceptJS tests are configured to emit **Allure** results under `output/allure-results`.

After running the e2e tests (headed or headless), you can generate and view an HTML report locally:

```bash
npm run allure:report
npm run allure:open
```

These commands use the `allure-commandline` package to produce a report under `output/allure-report` and open it in a browser.

### Running tagged scenarios

Scenarios in `tests/e2e/features/search.feature` are annotated with Gherkin tags (for example `@smoke`, `@search`, `@navigation`, and a feature-level tag `@demo_app`).

You can run only scenarios matching a tag using CodeceptJS' `--grep` option:

```bash
npx codeceptjs run --steps --grep @smoke
```

Examples:

- Run only the smoke/login scenario:

  ```bash
  npx codeceptjs run --steps --grep @smoke
  ```

- Run only the search scenarios:

  ```bash
  npx codeceptjs run --steps --grep @search
  ```

- Run all scenarios in the feature file via the feature-level tag:

  ```bash
  npx codeceptjs run --steps --grep @demo_app
  ```

## Sample scenarios

Defined in `tests/e2e/features/search.feature`:

1. **Search by exact item name**  
   - Navigate to the search page.  
   - Search for `"Banana"`.  
   - Expect `Banana` to be visible and `Apple` not to be visible in the results.

2. **Search with no matching results**  
   - Navigate to the search page.  
   - Search for `"XYZ123"`.  
   - Expect the `No results found.` message to be visible.

These scenarios are bound to step definitions in `tests/e2e/step_definitions/search_steps.js`.

## API tests with Java, JUnit 5, and RestAssured

API tests for the `/api/items` endpoint are implemented in a separate Maven module under `tests/`:

- Directory: `tests/api-java/`
- Tech stack: **JUnit 5**, **RestAssured**, **Hamcrest**, **Jackson**

### Running API tests

1. Start the Node.js app in one terminal from `TestProject`:

   ```bash
   npm start
   ```

2. In another terminal, from the `tests/api-java` directory, run:

   ```bash
   mvn test
   ```

The tests call `http://localhost:3000/api/items`, verifying the same behavior originally covered by the Jest + supertest tests.

## Useful npm scripts

From `package.json`:

- `npm start`  
  Starts the Express server on port 3000.

- `npm run test:e2e`  
  Runs the CodeceptJS tests with Playwright in headed mode.

- `npm run test:e2e:headless`  
  Runs the same tests in headless mode.

- `npm run test:pact:consumer`  
  Runs Pact **consumer** tests and produces a pact file under `pacts/`.

- `npm run test:pact:provider`  
  Verifies the Express provider implementation against the generated pact.

## CI with Jenkins

This project includes a sample `Jenkinsfile` for running the end-to-end tests in a Jenkins pipeline.

- **Checkout**: pulls the repository source.
- **Set up Node.js**: assumes Node.js and npm are already available on the Jenkins agent (or configured via the NodeJS plugin).
  - **Install dependencies**: runs `npm ci` (or falls back to `npm install`).
  - **Run API tests (Java / RestAssured)**: runs `mvn -B test` inside the `java-api-tests` directory.
- **Run Pact tests**: runs `npm run test:pact:consumer` followed by `npm run test:pact:provider`.
- **Build Docker image**: runs `docker build -t testproject:${BUILD_NUMBER} .` to build a Docker image on the agent.
- **Run e2e tests (headless)**:
  - Starts the app with `npm start` in the background.
  - Waits briefly for the server to come up.
  - Runs `npm run test:e2e:headless` so tests can run without a visible browser.
  - Shuts down the background server when finished.

### Using the Jenkinsfile

1. Create a **Pipeline** or **Multibranch Pipeline** job in Jenkins pointing to this Git repository: `https://github.com/devikiranm/DemoProject`.
2. Ensure a suitable Node.js version is available on your Jenkins agents (or configure the **NodeJS** plugin and update the `Set up Node.js` stage accordingly).
3. Trigger a build; Jenkins will automatically execute the stages defined in `Jenkinsfile`.

## Running via Docker

You can build and run the app in a Docker container locally (matching what Jenkins does in its Docker stage):

```bash
docker build -t testproject:local .
docker run --rm -p 3000:3000 testproject:local
```

Then open:

- http://localhost:3000

## Next steps / customization

- Add more items to the list or change the data model.
- Extend `search.feature` with additional scenarios (e.g., partial matches, case-insensitive search).
- Integrate a backend API for search instead of client-side filtering.
- Customize Playwright settings in `codecept.conf.js` (e.g., different browser, viewport size, timeouts).
