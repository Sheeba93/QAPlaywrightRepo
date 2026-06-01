const {After, Before} = require('@cucumber/cucumber');
const { POManager } = require('../PageObjects/POManager');
const { chromium } = require('playwright');

// Synchronous
Before(async function () {
          const browser = await chromium.launch({headless : false});
          const context = await browser.newContext();
          const page = await context.newPage();
          this.poManager = new POManager(page);
});


After(function () {
  // Assuming this.driver is return this.driver.quit();
  console.log("This is console log ")
});