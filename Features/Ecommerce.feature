Feature: Ecommerce validations
        @Smoke
        Scenario: PLacing an order
                Given user login into application using "anshika@gmail.com" and "Iamking@000"
                When user search for the product "ZARA COAT 3"
                Then user add the product into CART