//class 9 (if statement)

let num = 0; //check statement by == or ===

if (num == 25) {
    console.log("Yesss !!");
} else {
    console.log("Nooo !!");
}


if (num > 0) {
    console.log("Yes Positivess !!");
} else if (num < 0) {
    console.log("Nooo Negative !!");
} else {
    console.log("The num is a zero !!")
}


if (num === "0") { // strictly equal ===, data type and value both same
    console.log("Yessssssssssss !!");
} else {
    console.log("Nothinggggggg !!");
}


let name = "John";
let age = 26;
let haveDegree = false;
let experience = 5;

if (haveDegree == true || experience >= 2) {
    console.log(`${name} you are capable to work here`);
} else {
    console.log("Sorryyy !");
}