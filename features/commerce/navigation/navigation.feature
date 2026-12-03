@commerce @navigation @regression
Feature: Store category navigation
  As a shopper
  I want to browse the store's product departments
  So that I can quickly reach the products I want

  Background:
    Given I open the Demo Web Shop

  @positive @header-menu
  Scenario Outline: Open a product department from the header
    When I open the "<category>" category from the header
    Then the "<category>" category page should be displayed

    Examples: Departments in the storefront menu
      | category         |
      | Books            |
      | Computers        |
      | Electronics      |
      | Apparel & Shoes  |
      | Digital downloads|
      | Jewelry          |
      | Gift Cards       |
