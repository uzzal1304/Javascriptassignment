      ////////1st problem solving
//1 Create a variable called carName, assign the value Volvo to it.

let carName = "Volvo" ; 

//2 On one single line, declare three variables with the following names and values:


let firstName = "John";  // write variable name
let lastNam = "Doe" //write variable values 
let aged = 35; // write variable name and values both 

//3

let x = 10;
let y = 5;
x =x * y; //50 what will be the value of x ? 

//4
let length = 16; //number data type ? 
let lastName = "Johnson"; //string data type ? 

const a = {
  firstName: "John",  
  lastName: "Doe"
};    //object data type ? 

//5 Execute the function named myFunction.
 
 function myFunction() {
  alert("Hello World")
}
myFunction(); 

//6

const person ={
  name : "John",
  age : 50,
}
console.log(person.name+" is "+person.age)

//7
const btn = document.getElementById("btn");
btn.addEventListener("click", function(){
  alert("Button Clicked!");
});

//8
const cars = ["Volvo", "Jeep", "Mercedes"];
const Brand = "Ford";
cars[0] = Brand;
alert(cars);

//9
let num = Math.floor(Math.random() * 10) +1;
console.log(num)      //random number(1-10)

let mi = Math.max(10,11,14,17,20);
console.log(mi)    //20

let result = Math.sqrt(9);
console.log(result)     //3

//10

let xx = 10;
let yy = 5;

let what = xx > yy;
alert("x is greater than y " + what)

let ag = 16;
ag <= 18 ? alert("Too young") : alert("Old enough");

             //2nd (Problem solving)
 
//1
function celsiusToFahrenheit(celsius) {
  let farenheit = (celsius * 9/5) + 32;
  return farenheit;
}

console.log(celsiusToFahrenheit(0)); // 32
console.log(celsiusToFahrenheit(25)); // 77

//2
function isEven(num) {
  return (num % 2 === 0);
}

console.log(isEven(4)); // true
console.log(isEven(7)); // false

//3
function sum(a, b) {
  return a + b;
}

console.log(sum(3, 4)); // 7
console.log(sum(10, 20)); // 30

//4
function findSmallestNum(arr) {
  return Math.min(...arr);
}

console.log(findSmallestNum([3, 5, 1, 9])); // 1
console.log(findSmallestNum([-1, -5, 0, 10])); // -5

//5

function countVowels(str) {
  let count = 0;
  let vowels = 'aeiouAEIOU';

  for (let char of str){
    if (vowels.includes(char)){
      count++
    }
  }
  return count;
}

console.log(countVowels("hello world")); // 3
console.log(countVowels("Javascript")); // 3

//6

function getFirstElement(arr) {
  return arr.at(0);
}

console.log(getFirstElement([1, 2, 3])); // 1
console.log(getFirstElement(["a", "b", "c"])); // "a"

//7

function isArrayEmpty(arr) {
  return arr.length===0;
}

console.log(isArrayEmpty([])); // true
console.log(isArrayEmpty([1, 2, 3])); // false

//8

function factorialize(num) {
  if (num === 0 || num === 1) return 1;
  return num*factorialize(num-1);
}

console.log(factorialize(5)); // 120
console.log(factorialize(7)); // 5040

//9

function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("hello")); // "olleh"
console.log(reverseString("world")); // "dlrow"

//10

function toLowerCase(str) {
  return str.toLowerCase();
}

console.log(toLowerCase("HELLO WORLD")); // "hello world"
console.log(toLowerCase("JavaScript")); // "javascript"


//11

function stringLength(str) {
  return str.length;
}

console.log(stringLength("hello")); // 5
console.log(stringLength("world")); // 5

//12

function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}

console.log(mergeArrays([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]
console.log(mergeArrays(["a", "b"], ["c", "d"])); // ["a", "b", "c", "d"]

//13

function getLastElement(arr) {
  return arr[arr.length -1];
}

console.log(getLastElement([1, 2, 3])); // 3
console.log(getLastElement(["a", "b", "c"])); // "c"

//14

function getFirstCharacter(str) {
  return str[0];
}

console.log(getFirstCharacter("hello")); // "h"
console.log(getFirstCharacter("world")); // "w"

//15

function sumArray(arr) {
  return arr.reduce((a,b)=>a+b);
}

console.log(sumArray([1, 2, 3, 4])); // 10
console.log(sumArray([-1, -2, -3, -4])); // -10
console.log(sumArray([1.5, 2.5, 3.5])); // 7.5

        ///////////////সমাপ্ত///////////////////