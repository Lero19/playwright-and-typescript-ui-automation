@commerce @cart @regression
Feature: Shopping cart
  As a shopper
  I want to add products, review the cart, and remove items
  So that I can control what I am about to purchase

  Background:
    Given I open the Demo Web Shop
    And I log in using the configured customer account

  @positive @cart-management
  Scenario Outline: Add a product and remove it from the cart
    When I search for "<searchTerm>"
    And I add "<productName>" to the shopping cart
    Then my cart should contain "<productName>"
    When I clear the shopping cart
    Then the shopping cart should be empty

    Examples: Products that can be added without configuration
      | searchTerm | productName      |
      | laptop     | 14.1-inch Laptop |
      | smartphone | Smartphone       |

  @positive @multiple-products
  Scenario: Review and clear a cart with different products
    When I add a laptop and a smartphone to my cart
    Then my cart should contain both products
    When I clear the shopping cart
    Then the shopping cart should be empty

  @positive @quantity
  Scenario Outline: Update a cart item's quantity and verify the cart
    When I search for "<searchTerm>"
    And I add "<productName>" to the shopping cart
    And I change the quantity of "<productName>" to <quantity>
    Then the shopping cart should contain <quantity> unit of "<productName>"
    When I clear the shopping cart
    Then the shopping cart should be empty

    Examples: Quantities shoppers can select
      | searchTerm | productName      | quantity |
      | laptop     | 14.1-inch Laptop | 2        |
      | laptop     | 14.1-inch Laptop | 3        |
      | laptop     | 14.1-inch Laptop | 4        |
      | laptop     | 14.1-inch Laptop | 5        |
      | laptop     | 14.1-inch Laptop | 6        |
      | smartphone | Smartphone       | 2        |
      | smartphone | Smartphone       | 3        |
      | smartphone | Smartphone       | 4        |
      | smartphone | Smartphone       | 5        |
      | smartphone | Smartphone       | 6        |
