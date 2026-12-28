import {test,expect} from "@playwright/test"


test("title",async ({page})=>{

    await page.goto("http://localhost:5173/");
    let titles=await page.title();
    console.log(titles);


});

/* test("title",()=>{


});

test("title",()=>{


});
 */



