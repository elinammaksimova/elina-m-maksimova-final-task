@epic:Shopping @feature:Product_Detail
Feature: Product details
  A product's detail page shows its name, category, price, availability, condition and brand.

  @TC-SHOP-005 @story:View_product_info @severity:minor
  Scenario: TC-SHOP-005 The product page shows complete product information
    Given I am on the Products page
    When I open the details of the first product
    Then the product name is shown
    And the category, price, availability, condition and brand are all filled in
    And the Add to cart button is shown
