@epic:Shopping @feature:Product_Search
Feature: Product search
  Searching for a keyword filters the product list to matching items only.

  # Known defect: searching "dress" also returns "Sleeves Top and Short - Blue & Pink".
  @TC-SHOP-002 @story:Keyword_search @severity:normal @fail
  Scenario: TC-SHOP-002 Keyword search returns only matching products
    Given I am on the Products page
    When I search for "dress"
    Then the Searched Products heading is shown
    And every product shown has "dress" in its name
    And at least one product is shown
