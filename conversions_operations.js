// when we have to convert the strings values to number or number to string means one data type to other
// we can use like this : if we have to convert string value to number then we can use
let no="31"
let ValueInInt=Number(no)
console.log(typeof no)
console.log(typeof ValueInInt)
let bool=true
console.log(Number(bool))
let bool1=1
console.log(Boolean(bool1))
//conversion are as follows
/* 
"33"=33
"33abc"=NaN(Not A Number)
true=1;false=0
 */
console.log(+true) //perform type conversion
console.log(+"")   //perform type conversion
console.log("2" + 2 +2) 
console.log(2 + 2 +"2") 
