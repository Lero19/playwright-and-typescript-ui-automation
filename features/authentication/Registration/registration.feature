@registration @regression
Feature: Customer registration

  As a prospective customer
  I want to create a web shop account
  So that I can access customer shopping features

  # Data conventions for the Examples tables:
  #   random -> a unique value is generated for the run
  #   match  -> (confirmPassword) reuse the password that was used/generated above
  #   empty  -> the field is intentionally left blank

  Background:
    Given I am on the web shop home page
    When I open the registration form from the header

  @smoke @positive
  Scenario Outline: Register a new customer successfully
    When I register as a "<gender>" customer named "<firstName>" "<lastName>" with email "<email>", password "<password>" and confirm password "<confirmPassword>"
    Then my registration should complete successfully
    And I should be logged in with my new account

    Examples: Randomly generated customers
      | gender | firstName | lastName | email  | password | confirmPassword |
      | male   | random    | random   | random | random   | match           |
      | female | random    | random   | random | random   | match           |

    Examples: Known customer details with a generated email
      | gender | firstName | lastName | email  | password    | confirmPassword |
      | female | Thandi    | Mokoena  | random | Passw0rd!23 | match           |

  @negative
  Scenario Outline: Reject a registration with missing required fields
    When I register as a "<gender>" customer named "<firstName>" "<lastName>" with email "<email>", password "<password>" and confirm password "<confirmPassword>"
    Then the registration should be rejected with validation feedback
    And I should see the validation message "<message>"

    Examples:
      | gender | firstName | lastName | email  | password | confirmPassword | message                  |
      | male   |           | random   | random | random   | match           | First name is required.  |
      | female | random    |          | random | random   | match           | Last name is required.   |
      | male   | random    | random   |        | random   | match           | Email is required.       |
      | female | random    | random   | random |          |                 | Password is required.    |

  @negative
  Scenario Outline: Reject mismatched passwords
    When I register as a "<gender>" customer named "<firstName>" "<lastName>" with email "<email>", password "<password>" and confirm password "<confirmPassword>"
    Then the registration should be rejected with validation feedback
    And I should see the validation message "<message>"

    Examples:
      | gender | firstName | lastName | email  | password | confirmPassword | message                                              |
      | male   | random    | random   | random | random   | Different#456   | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | different#456   | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | Passw0rd!24     | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | 12345678        | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | lowercase       | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | UPPERCASE       | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | A1!bcde         | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | Aegis!123Qa     | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | short           | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | mismatch#789   | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | EntirelyDifferent9! | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | Password 123!  | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | CaseSensitive9! | The password and confirmation password do not match. |
      | female | random    | random   | random | random   | DifferentValue456! | The password and confirmation password do not match. |
      | male   | random    | random   | random | random   | AnotherPass#99 | The password and confirmation password do not match. |

  @negative @validation @email
  Scenario Outline: Reject an email address with an invalid format
    When I register as a "<gender>" customer named "random" "random" with email "<email>", password "random" and confirm password "match"
    Then the registration should be rejected with validation feedback
    And I should see the validation message "Wrong email"

    Examples: Invalid email formats
      | gender | email                    |
      | male   | plainaddress             |
      | female | missing-at.example.com   |
      | male   | local-part-only@         |
      | female | @missing-local.example   |
      | male   | two@@example.com         |
      | female | spaces in@example.com    |
      | male   | user@ example.com        |
      | female | user@example .com        |
      | male   | user@example..com        |
      | female | user..dots@example.com   |
      | male   | .leading-dot@example.com |
      | female | trailing-dot.@example.com|
      | male   | user@.example.com        |
      | female | user@-example.com        |
      | male   | user@example-.com        |
      | female | user@localhost           |
      | male   | user@domain              |
      | female | user@example.c           |

  @negative @validation @password
  Scenario Outline: Reject a password shorter than the store minimum
    When I register as a "<gender>" customer named "random" "random" with email "random", password "<password>" and confirm password "match"
    Then the registration should be rejected with validation feedback
    And I should see the validation message "Password must meet the minimum length of 6 characters."

    Examples: Passwords below six characters
      | gender | password |
      | male   | 12345    |
      | female | abcde    |
      | male   | A1!b     |
      | female | short    |
      | male   | 1234     |
      | female | Aa1      |
      | male   | pass     |
      | female | 1!x      |
