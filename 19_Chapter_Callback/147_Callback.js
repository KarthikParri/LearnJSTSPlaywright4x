function placeOrder(item, callback){
    console.log("Placing an order");
    console.log("Order Placed", item);
    callback();
}


// First Way - Named Function
console.log("---First Way: Named Function---");

function CompleteOrderPrint(){
    console.log("Normal Fn");
}

placeOrder("Burger", CompleteOrderPrint);

console.log(" ");



// Second Way - Anonymous Function
console.log("---Second Way: Anonymous Function---");

placeOrder("Burger", function(){
    console.log("Order is ready!, pick it up!");
});

console.log(" ");

// Third Way - Arrow Function
console.log("---Third Way: Arrow Function---");

placeOrder("Burger", () => {
    console.log("Arrow Fn, I am also a function wihtout name!")
});

console.log(" ");

// test('has title', async ({ page }) => {

// });


// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');
//   await expect(page).toHaveTitle(/Playwright/);
// });