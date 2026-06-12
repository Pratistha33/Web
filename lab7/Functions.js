//function without parameter
function hi1(){
    console.log("hi");
}
hi1();

//function with parameter
function hi2(name){
    console.log("hi "+name);   //concat
    console.log(`hi ${name}`);
}
hi2("pratistha");

//unnamed function without parameter (arrow function is also used)
const hi3=() => {
    console.log("hi");
}
hi3();

//unamed function with parameter (arrow function is also used)
const hi4=(number) =>{
    console.log(number);
}
hi4(38743);


