const{test, expect} = require('@playwright/test');   // importing annotations from the jars
const {POManager} = require('../PageObjects/POManager.js'); // importing the LoginPage class
const { json } = require('node:stream/consumers');

const dataset= JSON.parse(JSON.stringify(require('../Utils/Testdata.json')));


test('CLient APP' , async ({page})=>{


    const poManager = new POManager(page);

    const loginPage=poManager.getLoginpage();
    const cardsPage=poManager.getcardspage();
    await loginPage.goTo();
    await loginPage.validLogin(dataset.username,dataset.password);
    
    await cardsPage.TraverseThroughCard(dataset.productname);

    

})


for (const data of dataset)
{
    test(`CLient APP ${data.productname}` , async ({page})=>{


    const poManager = new POManager(page);

    const loginPage=poManager.getLoginpage();
    const cardsPage=poManager.getcardspage();
    await loginPage.goTo();
    await loginPage.validLogin(dataset.username,dataset.password);
    
    await cardsPage.TraverseThroughCard(dataset.productname);

    

})
}