
Feature: Shopping cart

  Background:
    Given I am on the Toolshop website

  Scenario: Add a product to the cart
    Given I have selected a product
    When I add the product to my cart
    Then the product should appear in my cart
    And the cart should display the correct quantity

  Scenario: View an empty cart
    Given I have not added any products
    When I open my shopping cart
    Then I should see an empty cart

  Scenario: Remove a product from the cart
    Given I have added a product to my cart
    When I remove the product
    Then the product should no longer appear in my cart
