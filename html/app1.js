//num to string(class 3)
example = 555;
example = String(100 + 20);
//date to string
example = String(new Date());
//boolean to string
example = String(true);
//array to string
example = String([12, 2, 15, 21]);
//another way with toString() method
example = (555).toString();


//string to num
example = Number("5555");
//boolean to num
example = Number(true);
//text or string to num
example = Number("hello js");
//parseInt() & parseFloat() method
example = parseInt("555.545455454");
example = parseFloat("555.54545454");

val1 = "6";
val2 = 6;
example = Number(val1 + val2);


console.log(example);
console.log(typeof example);
console.log(example.length); //length just working in "String", not other method
console.log(example.toFixed(4)); //toFixed just working in "Number"