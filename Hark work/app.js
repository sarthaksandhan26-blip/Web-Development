// for(let i = 1; i <=20; i++) {
//     console.log(i);
// }

// for(let i=10; i>=1; i--) {
//     console.log(i);
// }

let n = prompt("Enter a number: ");
n = parseInt(n);

for(let i = n; i <= n*10; i=i+n) {
    console.log(i);
}