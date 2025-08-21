Feature: The Internet home page

  Scenario: Visiting the home page shows the correct title and heading
    Given I open "/"
    Then the page title should contain "The Internet"
    And I should see the heading "Welcome to the-internet"
