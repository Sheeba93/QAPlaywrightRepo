const {LoginPage} = require('../PageObjects/LoginPage')
const {CardsPage} = require('../PageObjects/CardsPage')

class POManager{

    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(page);
        
        this.cardsPage = new CardsPage(page);
    }

    getLoginpage(){
        return this.loginPage;
    }

    getcardspage(){
         return this.cardsPage;
    }

}

module.exports = {POManager}