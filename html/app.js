//alert("Hello")

//var
var name = "Rakin";
name = "Rakhi"; //Reassign possible for var & let //override
console.log(name);

//let
let age = 40;
console.log(age);

let input = prompt("what is your name? ");
alert("Hello " + input);

let address = "Dhaka";
console.log(address);

//const
const city = ["Manikganj", "Dhaka", 40];
city.push("Khulna");
//city = "Khulna";          //Reassign not possible for const
console.log(city);



//Data Types(class 2)
let val = true; //boolean
console.log(typeof val);

let num = 45; //number
console.log(typeof num);

let text = "hello world"; // String
console.log(typeof text);

let sampleVar = null; //Null is a bug that shows object data types
console.log(typeof sampleVar);

let val2 = Symbol(); //symbol
console.log(typeof val2);

let val3 = undefined; //Undefined
console.log(typeof val3);