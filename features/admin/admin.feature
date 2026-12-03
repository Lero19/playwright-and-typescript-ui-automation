@admin @regression
Feature: Store administration entry point
  As a test engineer
  I want to verify the public storefront is available
  So that basic availability is monitored

  Scenario: Store home page responds
    Given I open the Demo Web Shop
    Then the store home page should be displayed
