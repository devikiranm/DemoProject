const { I } = inject();
const searchPage = require('../pages/searchPage');

Given('I am on the search page', () => {
  searchPage.open();
});

When('I log in with valid credentials', () => {
  searchPage.login();
});

Then('I should see the application section', () => {
  searchPage.seeApplicationSection();
});

Then('the Home tab should be active', () => {
  searchPage.seeHomeTabActive();
});

When('I search for {string}', (term) => {
  searchPage.search(term);
});

Then('I should see {string} in the results', (item) => {
  searchPage.seeItemInResults(item);
});

Then('I should not see {string} in the results', (item) => {
  searchPage.dontSeeItemInResults(item);
});

Then('I should see a message that there are no results', () => {
  searchPage.seeNoResultsMessage();
});

When('I open the Reports tab', () => {
  searchPage.openReportsTab();
});

Then('the Reports panel should be visible', () => {
  searchPage.seeReportsTabVisible();
});

When('I open the Settings tab', () => {
  searchPage.openSettingsTab();
});

Then('the Settings panel should be visible', () => {
  searchPage.seeSettingsTabVisible();
});
