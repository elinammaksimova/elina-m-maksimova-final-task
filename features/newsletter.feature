@epic:Marketing @feature:Newsletter
Feature: Newsletter subscription
  A visitor can subscribe to the newsletter from the footer without logging in.

  @TC-SHOP-009 @story:Footer_subscription @severity:minor
  Scenario: TC-SHOP-009 Subscribing from the footer shows a success message
    Given I am on the home page
    When I scroll to the Subscription section in the footer
    And I subscribe with a new email address
    Then I see the subscription success message
    And the subscription email field is empty
