@epic:Shopping @feature:Checkout
Feature: Checkout
  A new user can register, add a product to the cart and complete a full checkout,
  and then sees the order confirmation.

  # Known defect: the confirmation page shows no order ID; it only appears in the URL (/payment_done/<id>).
  @TC-SHOP-001 @story:Full_E2E_flow @severity:critical @fail
  Scenario: TC-SHOP-001 Happy path - register, browse and check out
    Given a new user who does not have an account yet
    And I am on the home page
    When I go to the Signup and Login page
    And I start signing up with the new user's name and email
    And I fill in the account details and create the account
    Then I see that the account was created and continue
    And the navbar shows that I am logged in
    When I go to the Products page from the navbar
    And I add the first product to the cart
    And I choose View Cart in the modal
    And I proceed to checkout from the cart
    Then the delivery address matches my registration details and I place the order
    When I pay with the test card and confirm the order
    Then I see that the order was placed
    And the URL contains "/payment_done/"
    And the order ID is shown on the confirmation page
