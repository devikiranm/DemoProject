@demo_app
Feature: Demo app login, navigation, and search
  As a user
  I want to log in, navigate between tabs, and filter items using a search box
  So that I can explore the application and quickly find what I am looking for

  @smoke @login @home
  Scenario: Successful login shows application and Home tab
    Given I am on the search page
    When I log in with valid credentials
    Then I should see the application section
    And the Home tab should be active

  @search @positive
  Scenario: Search by exact item name
    Given I am on the search page
    And I log in with valid credentials
    When I search for "Banana"
    Then I should see "Banana" in the results
    And I should not see "Apple" in the results

  @search @negative
  Scenario: Search with no matching results
    Given I am on the search page
    And I log in with valid credentials
    When I search for "XYZ123"
    Then I should see a message that there are no results

  @navigation @reports
  Scenario: Navigate to Reports tab
    Given I am on the search page
    And I log in with valid credentials
    When I open the Reports tab
    Then the Reports panel should be visible

  @navigation @settings
  Scenario: Navigate to Settings tab
    Given I am on the search page
    And I log in with valid credentials
    When I open the Settings tab
    Then the Settings panel should be visible
