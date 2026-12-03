@commerce @search @smoke @regression
Feature: Product search
  As a shopper
  I want to search for a product
  So that I can find items in the store

  Background:
    Given I open the Demo Web Shop

  @positive @smoke
  Scenario Outline: Find a product using a familiar keyword
    When I search for "<searchTerm>"
    Then search results should be displayed
    And the search results should include "<productName>"

    Examples: Product searches shoppers commonly use
      | searchTerm | productName      |
      | laptop     | 14.1-inch Laptop |
      | computer   | Simple Computer  |
      | smartphone | Smartphone       |

    Examples: Case-insensitive and partial product searches
      | searchTerm       | productName      |
      | Laptop           | 14.1-inch Laptop |
      | LAPTOP           | 14.1-inch Laptop |
      | lap              | 14.1-inch Laptop |
      | 14.1-inch        | 14.1-inch Laptop |
      | 14.1-inch Laptop | 14.1-inch Laptop |
      | Smartphone       | Smartphone       |
      | SMARTPHONE       | Smartphone       |
      | smart            | Smartphone       |
      | phone            | Smartphone       |
      | Computer         | Simple Computer  |
      | COMPUTER         | Simple Computer  |
      | simple computer  | Simple Computer  |
      | Simple           | Simple Computer  |
      | Simple Computer  | Simple Computer  |
      | puter            | Simple Computer  |
      | phone            | Smartphone       |
