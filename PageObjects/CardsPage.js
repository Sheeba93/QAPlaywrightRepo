class CardsPage{

    constructor(page){
        this.cards = page.locator(".card-body");
    }


    async waitForCard(){
        await this.cards.first().waitFor();
        this.totalcount = await this.cards.count();
        
    }

    async TraverseThroughCard(productname){

        for (let i=0;i<this.totalcount;i++)
    {
        console.log(i);
        if (await this.cards.nth(i).locator("b").textContent() === this.productname)
        {
            await this.cards.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    }

}
module.exports={CardsPage}