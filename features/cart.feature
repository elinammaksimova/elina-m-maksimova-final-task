@epic:Shopping @feature:Cart
Feature: Shopping cart
  Products can be added to and removed from the cart, and the cart shows the right items and totals.

  @TC-SHOP-003 @story:Add_multiple_products @severity:normal
  Scenario: TC-SHOP-003 Adding two products shows both in the cart
    Given I am on the Products page
    When I add the first product to the cart
    And I choose Continue Shopping in the modal
    And I add the second product to the cart
    And I choose View Cart in the modal
    Then the cart has 2 rows
    And each row shows the right name, price, quantity 1 and line total
    And the cart total is the sum of the product prices

  @TC-SHOP-004 @story:Remove_product @severity:normal
  Scenario: TC-SHOP-004 Removing a product updates the cart
    Given the cart contains a product
    And I am on the Cart page
    When I delete the first product in the cart
    Then the deleted product is no longer in the cart
    And the Cart is empty message is shown if no products are left
    And I am still on the Cart page with no page errors
