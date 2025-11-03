// //class 6 String template
// // First letter upper case lower case projectdddddd

// let userName = prompt("What is ypur name? : ");
// let usernameUpper = userName.toUpperCase();
// let usernameLower = userName.toLowerCase();

// let firstLetter = usernameUpper.slice(0, 1);
// let totalLength = userName.length;
// let remains = usernameLower.slice(1, totalLength);

// alert(`Hello ${firstLetter}${remains}`);

const name = "Rakin";
const age = 25;
const job = "Jobless";
const city = "Dhaka";
let html;

// // without template Old Way
// html = "<ul>" +
//     "<li> Name: " + name + "</li>" +
//     "<li> Age: " + age + "</li>" +
//     "<li> job: " + job + "</li>" +
//     "<li> City: " + city + "</li>" +
//     "</ul>"

// document.body.innerHTML = html;


//with template new way
html = `
<ul>
<li> Name : ${name} </li>
<li> Age : ${age} </li>
<li> Job : ${job} </li>
<li> City : ${city} </li>
`
document.body.innerHTML = html;