console.log("hello");
var a = 20;
var a = 30; // redeclare
console.log(a, "a ko value>>");
// let b = 30;
let b = 40; // no redeclare
console.log(b, "b>>");
const c = 40;
console.log(c, "c>");
console.log("hiii");

const abhash = [1, 2, 3, 4];
//foreach example
const array1 = abhash.forEach((num) => num * 1);
console.log(array1, "arr1");

console.log(">>>>>>");
// map example
const arr = abhash.map((item) => item * 1); // always returns arrays
console.log(arr, "array");

//filter example
console.log(abhash.filter((item) => item !== 2)); // returns in array

//reduce example

const sum = abhash.reduce((acc, item) => acc + item, 1);

console.log(sum, "sum");

//acc=1 item=1 / 2
//acc=2 item=2 /4

const obj = { name: "abhash", address: "biratnagar" }; // key-value pair
console.log(Object.keys(obj), " kerys");
console.log(Object.values(obj), "value");
console.log(Object.entries(obj), "al");

//value access
console.log(obj.name, "name");

//destructuring
const { name, address } = obj;
console.log(address, "a");
