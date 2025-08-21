Feature: Login error

  Background:
    Given I open "/login"

  Scenario: Invalid credentials show an error
    When I fill in "username" with "baduser"
    And I fill in "password" with "badpass"
    And I click the login button
    Then I should see a flash message containing "Your username is invalid!"
