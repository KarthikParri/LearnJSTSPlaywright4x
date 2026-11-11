// Left Hand Traingle pattern

// *
// * *
// * * *
// * * * *
// * * * * *

let n = 3;

for (let i = 1; i <= n; i++) {
    for (let j = 1; j<=i; j++) {
        process.stdout.write("* ");
    }
    console.log("");
}

console.log(" ");
console.log("--------- ");
console.log(" ");

// Inverted Left Hand Triangle Pattern
// *****
// ****
// ***
// **
// *

let r = 3;
for(let i=r;i>=1;i--){
    for(let j=1;j<=i;j++){
        process.stdout.write("* ");
    }
    console.log("");
}