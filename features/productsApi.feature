@epic:API @feature:Products_API
Feature: Products API
  The products API lists and searches products, and rejects requests that are missing parameters.

  @TC-SHOP-006 @story:List_all_products @severity:critical
  Scenario: TC-SHOP-006 GET /api/productsList returns a valid product list
    When I request the list of all products from the API
    Then the response code is 200
    And the response contains at least one product
    And every product has an id, name, price, brand and category
    And all product ids are unique

  # Known defect: searching "top" also returns "Little Girls Mr. Panda Shirt" and "Colour Blocked Shirt - Sky Blue".
  @TC-SHOP-007 @story:Search_products @severity:normal @fail @slow
  Scenario: TC-SHOP-007 POST /api/searchProduct returns matching results
    When I search the API for products matching "top"
    Then the response code is 200
    And the response contains at least one product
    And every product name in the response contains "top"

  @TC-SHOP-008 @story:Missing_parameter @severity:minor
  Scenario: TC-SHOP-008 POST /api/searchProduct without a search term returns 400
    When I search the API for products without a search term
    Then the response code is 400
    And the response message says the "search_product" parameter is missing
