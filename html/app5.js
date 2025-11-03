//class 7

const num = [22, 2, 34, 56, 41, 77];
const num2 = new Array(23, 36, 48, 59);
const color = new Array("red", "green", "blue");
let value;

value = Array.isArray(num); //check array or not
num[0] = 100; //change a array value index wise
value = num[0];

value = num.indexOf(41); //determine index of a spcific number
num.push(101); //add a value in last index
num.unshift(150); //add a value in first index

num.pop(); // delete from last index
num.shift(); //delete from first index
value = num.length;
num.splice(1, 2); //delete index values from 1 index to 2
num.reverse(); //reverse order

value = num.concat(num2); // add two arrays
value = color.sort(); // sort text ascending  
value = num2.sort(function(x, y) { //sort number
    return x - y;
});

function over50(num) {
    return num > 50;
}
value = num.find(over50); // find first element over 50

console.log(value);
console.log(num);