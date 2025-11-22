// function cartprice(val1,val2, ...num1){
//     return num1
// }
// // console.log(cartprice(200,310,400,500,600,700,800,900));
// // console.log(val1);
// // console.log(val2);

// const user={
//     name:"Niraj",
//     age:20,
//     location:"India"
// }
// function handleObject(anyobject){
    
//         console.log(`The User Name is ${anyobject.name} his age is ${anyobject.age} and he is from ${anyobject.location}`);}
// handleObject(user)    

// const myarray=[200,300,400,500,600]
// function returnsecondvalue(getarray){
//     return getarray[1]
// }
/*
const WelcomeUser1 = {
    username:"Niraj",
    RollNo:101,
    age:20,
    location:"India",

    welcomeUser:function(){
        console.log(`Welcome ${this.username} your Roll No is ${this.RollNo}`);
        console.log(this);
    }
}
WelcomeUser1.welcomeUser()
WelcomeUser1.username="Ravi"
WelcomeUser1.welcomeUser()
console.log(this)

function chai (){
    console.log(this);
}
chai()

*/
//--------------------arrow function and this keyword-----------------
const addtwo=(a,b)=>{
    console.log(a+b)
}

addtwo(23,56)
