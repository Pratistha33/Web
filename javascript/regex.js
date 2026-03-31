console.log("Regular expression");

let text="We love music!";
let pattern=/music/gi;   // i makes it case insensetive, g makes its scope global



let found=text.search("pattern"); //passing pattern

console.log(found);  //if not found;returns -1

text=" We love music! Music makes everything better";

let newText=text.replaceAll(pattern,"coffee");
console.log(newText);

//regex pattern

//https://regex101.com

let t="Life";
let r=/e$/.exec(t);
console.log(r);

r=/L$/.exec("Life");
console.log(r);

r=/^L/.exec("Life");
console.log(r);
 r=/^Life$/.exec("Life");
 console.log(r);

//digits
r=/[0-9]{6}/.exec("162434"); //{6} means there must be 6 digit
console.log(r);

