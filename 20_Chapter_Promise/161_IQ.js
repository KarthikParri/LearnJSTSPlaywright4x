// let resolved = new Promise(function (resolve, reject) {
//     resolve(42);
// });
// resolved.then(function (value) {
//     console.log("Answer:", value);
// });

// let rejected = new Promise(function (resolve, reject) {
//     reject("Something broke");
// });

// rejected.catch(function (err) {
//     console.log("Caught:", err);
// });


// let p = Promise.resolve(5);
// p.then(function (val) {
//     return val * 10; // returns - 5* 10 =50
// }).then(function (val) {
//     console.log("Result:", val); //result: 50
// });



// Promise.resolve(1)
//     .then(function (val) {
//         console.log(val); // val - 1
//         return val + 1;
//     })
//     .then(function (val) {
//         console.log(val); // val - 2
//         return val + 1;
//     })
//     .then(function (val) {
//         console.log(val); // val - 3
//     });

// Promise.resolve("start")
//     .then(function (val) {
//         console.log(val);
//         throw new Error("Broke at step 2");
//     })
//     .then(function () {
//         console.log("This will NOT run");
//     })
//     .catch(function (err) {
//         console.log("Caught:", err.message);
//     });


Promise.reject("Test failed")
    .then(function (data) {
        console.log("Data:", data);
    })
    .catch(function (err) {
        console.log("Error:", err);
    })
    .finally(function () {
        console.log("Cleanup done");
    });