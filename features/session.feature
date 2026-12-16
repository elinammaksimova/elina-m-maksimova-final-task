@epic:Auth @feature:Session
Feature: Session handling
  A logged-in user who opens the login page is sent to the home page instead.

  @TC-SHOP-010 @story:Redirect_logged-in_user @severity:minor
  Scenario: TC-SHOP-010 A logged-in user is redirected away from the login page
    Given I am logged in as a newly registered user
    When I go directly to "/login"
    Then I am redirected to the home page
    And the navbar shows that I am logged in
