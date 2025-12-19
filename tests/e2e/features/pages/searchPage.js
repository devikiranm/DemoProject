const { I } = inject();

module.exports = {
  // Locators
  fields: {
    username: '#username',
    password: '#password',
    searchInput: '#searchInput',
  },

  buttons: {
    login: '#loginButton',
  },

  sections: {
    login: '#loginSection',
    app: '#appSection',
    homeTab: '#tab-home.tab-content.active',
    reportsTab: '#tab-reports.tab-content.active',
    settingsTab: '#tab-settings.tab-content.active',
  },

  lists: {
    results: '#resultsList',
  },

  messages: {
    noResults: '#noResults',
    reportsContent: '#reportsContent',
    settingsContent: '#settingsContent',
  },

  tabs: {
    reports: '[data-tab="reports"]',
    settings: '[data-tab="settings"]',
  },

  // Actions
  open() {
    I.amOnPage('/');
  },

  login(username = 'demo', password = 'password') {
    I.fillField(this.fields.username, username);
    I.fillField(this.fields.password, password);
    I.click(this.buttons.login);
  },

  search(term) {
    I.fillField(this.fields.searchInput, term);
  },

  openReportsTab() {
    I.click(this.tabs.reports);
  },

  openSettingsTab() {
    I.click(this.tabs.settings);
  },

  // Assertions
  seeApplicationSection() {
    I.seeElement(this.sections.app);
    I.dontSeeElement(this.sections.login);
  },

  seeHomeTabActive() {
    I.seeElement(this.sections.homeTab);
  },

  seeItemInResults(item) {
    I.see(item, this.lists.results);
  },

  dontSeeItemInResults(item) {
    I.dontSee(item, this.lists.results);
  },

  seeNoResultsMessage() {
    I.see('No results found.', this.messages.noResults);
  },

  seeReportsTabVisible() {
    I.seeElement(this.sections.reportsTab);
    I.see('Reports content goes here for navigation tests.', this.messages.reportsContent);
  },

  seeSettingsTabVisible() {
    I.seeElement(this.sections.settingsTab);
    I.see('Settings content goes here for navigation tests.', this.messages.settingsContent);
  },
};
