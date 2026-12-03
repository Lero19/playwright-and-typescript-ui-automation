@commerce @checkout @regression
Feature: Customer checkout
  As a registered customer
  I want to sign in, choose a product, and complete checkout
  So that my order is placed with the correct billing details

  Background:
    Given I open the Demo Web Shop
    And I log in using the configured customer account

  @positive @order-placement
  Scenario Outline: Place an order using a supported billing country
    When I add "<productName>" to my cart from the "<searchTerm>" search
    And I complete checkout using the "<country>" billing profile
    Then the order should be confirmed
    And the cart should be empty after the order

    Examples: Billing profiles available for checkout
      | searchTerm | productName      | country       |
      | laptop     | 14.1-inch Laptop | United States |
      | smartphone | Smartphone       | Canada        |
