let b= new Boolean(true);
console.log(typeof b);
let s=b.toString();
console.log(s);
console.log(typeof s); 
if(b==s)
{
    console.log("b and s are equal");
}
else
{
    console.log("b and s are not equal");
    
}
//number
let n=Number("10");
console.log(n);10

if (isNaN(n))
{
    console.log("n is not a number");
}
else{
console.log("n is a number");
}
console.log(Number.MIN_VALUE);
console.log(Number.MAX_VALUE);

console.log(n.toFixed());
console.log(n.toString());

//string
let name= new String("Ram Kumar Thapa");
console.log(typeof name);

console.log(name.length);
var na=name.toString();
console.log(typeof na);

let str="Apple,Banana,Kiwi";
let part=str.slice(7,13);
console.log(part);

let text="Please visit college";
let newText=text.replace("College", "HDC");
console.log(newText);

console.log(newText.toUpperCase());
console.log(newText.toLowerCase());

let fruits=str.split(","); //split the string to array(conversion) spaces and characters written inside the split is not shown in array.
console.log(fruits)

let text1="hello";
let text2="world";
let text3=text1.concat(" ",text2,"!");
console.log(text3);

console.log(text1 [0]);
console.log(text1.charAt(0));
console.log(text1.charCodeAt(0));

name="           RAM              ";
console.log(name.length);
console.log(name);
name=name.trim();
console.log(name);
console.log(name.lenth);



