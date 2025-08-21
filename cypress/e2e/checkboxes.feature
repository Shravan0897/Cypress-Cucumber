Feature: Checkboxes

  Background:
    Given I open "/checkboxes"

  Scenario: Toggle checkboxes
    When I toggle checkbox number 1
    And I toggle checkbox number 2
    Then checkbox number 1 should be checked
    And checkbox number 2 should not be checked
