//class 8 (Object literals)
const person = {
    firstName: "Sheikh",
    lastName: "Rakin",
    age: 25,
    mail: "sheikhrakin2000@gmail.com",
    address: {
        city: "Khulna",
        zipcode: 1212,
        roadNo: 12
    },
    birthYear: function() {
        return 2025 - this.age;
    }
}

value = person.firstName;
value = person.age;
value = person.address.city;
value = person.birthYear();

console.log(value);

const people = [
    { name: "Rakhi", age: 23 },
    { name: "Rakin", age: 25 },
    { name: "RRRR", age: 13 }
];
for (let i = 0; i < people.length; i++) {
    console.log(people[i].name);
}