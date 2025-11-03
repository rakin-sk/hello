//(class 5) String Methods
let str1 = "First JS rakin JS";
let str2 = " Learn more";

//charAt() method
console.log(str1.charAt(3));
//charCodeAt() method
console.log(str1.charCodeAt(3));
//fromCharCode() method
console.log(String.fromCharCode(115));
//concat() method
console.log(str1.concat(str2));
//endsWuth() method
console.log(str1.endsWith("JS")); //case sensitive
//includes() method
console.log(str1.includes("First"));
//indexOf() method
console.log(str1.indexOf("JS"));
//lastIndexOf() method
console.log(str1.lastIndexOf("First"));
//match()
console.log(str1.match(/JS/g));
//repeat
console.log(str1.repeat(3));
//replace
console.log(str1.replace(/JS/g, "Python"));
//slice()
console.log(str1.slice(1, 5));
//split
console.log(str1.split("r"));
//toUppedCase() & tpLowerCase()
console.log(str1.toUpperCase());
console.log(str2.toLowerCase());


//project
let tweet = prompt("Compose your tweet: ");

let sliceTweet = tweet.slice(0, 140);
alert(`${sliceTweet} \n your original tweet size was: ${tweet.length}`);
console.log(sliceTweet.length);