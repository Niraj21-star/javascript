"use strict";
// alert(3+3) // can be used on browser not on console
console.log("hello");console.log("world") //use semicolon for separating two lines

//data types in js
//primitive data types:
// typeof() used to find the data types 
// int =numbers for range of power(2 to 53)
// bigint used to store numbers above this range
//string ""
//Boolean
// null = standalone value
//undefined=the value is not defined yet
//symbol=used for uniqueness) {
console.log(typeof(undefined))
console.log(typeof(null))

//there are two data types on basis of how data is stored and access in memory
//1.primitive 2.Non-primitive
//1.primitive:
//7 types:string,number,boolean,null,undefined,symbol,BigInt
//Refernce (Non primitve)
//Array,objects,Functions
//Array:
const Heroes=["Shaktiman","Naagraj","Doga"];
console.log(typeof(Heroes))
//structure
let myobj={
    name:"Niraj",
    age:20
}
console.log(typeof(myobj))
//function
const myfunction=function()
{
    console.log("hello world");
}
console.log(typeof(myfunction))