// n = 3
//     *
//   * *
// * * *

let n = 3;

for(let i=1;i<=n;i++){
    for(let j=1;j<=n-i;j++){
        process.stdout.write("  ");
    }
    for(let j=1;j<=i;j++){
        process.stdout.write("* ");
    }
    console.log("");
}

console.log(" ");
console.log("--------- ");
console.log(" ");

// Inverted Right Hand Triangle Pattern
// *****
//   ***
//    **
//     **
//      *


let r = 3;
for(let i=r;i>=1;i--){
    for(let j=1;j<=r-i;j++){
        process.stdout.write("  ");
    }
    for(let j=1;j<=i;j++){
        process.stdout.write("* ");
    }
    console.log("");
}
