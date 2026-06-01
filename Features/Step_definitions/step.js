const { When, Then, Given } = require('@cucumber/cucumber');
const { POManager } = require('../../PageObjects/POManager.js');
const { chromium } = require('playwright');

Given('user login into application using {string} and {string}', async function (username, password) {
           // Write code here that turns the phrase above into concrete actions
           
          
          const loginPage=this.poManager.getLoginpage();
          const cardsPage=this.poManager.getcardspage();

          await loginPage.goTo();
          await loginPage.validLogin(username,password);
          
         });


When('user search for the product {string}', async function (productname) {
           await cardsPage.TraverseThroughCard(productname);
         });

Then('user add the product into CART', function () {
           // Write code here that turns the phrase above into concrete actions
           
         });

