exports.config = {
  tests: './tests/e2e/features/step_definitions/*.js',
  output: './output',
  helpers: {
    Playwright: {
      url: 'http://localhost:3000',
      show: true,
      browser: 'chromium'
    }
  },
  include: {},
  bootstrap: null,
  mocha: {},
  name: 'TestProject',
  gherkin: {
    features: './tests/e2e/features/*.feature',
    steps: ['./tests/e2e/features/step_definitions/search_steps.js']
  },
  plugins: {
    pauseOnFail: {},
    retryFailedStep: {
      enabled: true
    },
    screenshotOnFail: {
      enabled: true
    },
    allure: {
      enabled: true,
      require: '@codeceptjs/allure-legacy',
      outputDir: 'output/allure-results'
    }
  }
};
