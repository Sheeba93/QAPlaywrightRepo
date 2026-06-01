class LoginPage{

    constructor(page){
        this.page = page;
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword")
        this.loginbtn = page.locator("#login")
        
    }
  
    async goTo(){

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }
    
    async validLogin(username,password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();
        await this.page.waitForLoadState("networkidle")
    }

}
    //to make this class public and accessible to whole framework , we have to make it public . That is why export 
    module.exports={LoginPage}
