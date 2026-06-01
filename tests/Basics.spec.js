const{test, expect} = require('@playwright/test');   // importing annotations from the jars

//test('testcasename' , async function(){

// })     // below written async ()==>     is equivalent to this


// test('tcname', async ()=>{

// });

//{browser} is a fixture .


test(`@Web First testcase`, async({browser})=>{  //Testcase for incorrect login

    const context= await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("testing");
    await page.locator("#password").fill("learning");
    //await page.locator("#usertype").click();
    await page.locator("#signInBtn").click();
    await page.locator("[style*='block']").textContent();
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");

})

//Testcase for Correct login
test(`@Web Second testcase`, async({browser})=>{  

    const context= await browser.newContext();
    const page = await context.newPage();

    
    const username = page.locator("#username");
    const password = page.locator("#password");   // instead of writing the locator in steps , we can define here as well
    const signinbtn = page.locator("#signInBtn");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await username.fill("testing");
    await password.fill("Learning@830$3mK2");
    //await page.locator("#usertype").click();
    await signinbtn.click();
    await page.locator("[style*='block']").textContent();
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signinbtn.click();
    
    //console.log(await page.locator(".card-body a").first().textContent());
    expect(await page.locator(".card-body a").first()).toContainText("iphone X");
})

test('Third TC', async ({browser})=>{
    const context= await browser.newContext();
    const page = await context.newPage();


    const username = page.locator("#username");
    const password = page.locator("#password");   // instead of writing the locator in steps , we can define here as well
    const signinbtn = page.locator("#signInBtn");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await username.fill("testing");
    await password.fill("Learning@830$3mK2");
    
    await signinbtn.click();

    const dropdown= page.locator("select.form-control");
    await dropdown.selectOption("consult");

    await page.locator(".checkmark").last().click();
    await page.locator("#okayBtn").click();

    expect(page.locator(".checkmark").last()).toBeChecked();
    //ischecked() returns true or false in the log . Not in the report . Therefore tobchecked() method is used for assertions

    await page.locator("#terms").uncheck();
    //In order to verify if the checkbox is UNCHECKED , we do not have any direct method like 'tobechecked' .
    //So we are going to use 'Ischecked' and add assertion

    expect(await page.locator("#terms").isChecked()).toBeFalsy();       


    

    //await page.pause();
})

test('New Tab TC', async( {browser})=>{
    const context=await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const link=page.locator("[href*='documents-request']");

    const [Page2] = await Promise.all([
    context.waitForEvent('page'),
    link.click()
  ]);

    //await expect(Page2.locator(".im-para red")).toContainText("Please email us at mentor@rahulshettyacademy.com with below template to receive response");
       
    const text= await Page2.locator(".red").textContent();
    
    const arraytext = text.split("@");
    const email=arraytext[1].split(" ")[0];

    const username = page.locator("#username");

    await username.fill(email);
    console.log(await username.textContent());
    await page.pause();
})

test('Client dashboard', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

   console.log("Login");

   const username = await page.locator("#userEmail")
   const password = await page.locator("#userPassword")
    const loginbtn = await page.locator("#login")
    
   //anshika@gmail.com
   //IamKing@000

   await username.fill("anshika@gmail.com")
   await password.fill("Iamking@000")
    await loginbtn.click();
    await page.waitForLoadState("networkidle")
    
    const cards = await page.locator(".card-body");
    await cards.first().waitFor();
    const totalcount = await cards.count();

    console.log(totalcount);

    for (let i=0;i<totalcount;i++)
    {
        console.log(i);
        if (await cards.nth(i).locator("b").textContent() === "ZARA COAT 3")
        {
            //await cards.nth(i).locator(".fa.fa-shopping-cart").click();
            await cards.nth(i).locator("text= Add To Cart").click();
            console.log("added to cart")
        }
    }

    
})


test('Playwright methods', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login") 
   await page.getByPlaceholder('email@example.com').fill("anshika@gmail.com");
   await page.getByPlaceholder('enter your passsword').fill("Iamking@000")
   await page.getByRole('button' , {name: "login"}).click();
   await page.waitForLoadState("networkidle")
   const cards = await page.locator(".card-body");
   await cards.first().waitFor();
   await cards.filter({hasText: 'ZARA COAT 3'}).getByRole('button').last().click();
   await page.getByRole('listitem').page.getByRole('button',{name:" Add To Cart"})
   await expect( page.getByText("ZARA COAT 3")).toBeVisible();
   await page.getByRole('button',{name: "Checkout"}).click();
   await expect(page.getByLabel("anshika@gmail.com")).toBeVisible();

    
})
