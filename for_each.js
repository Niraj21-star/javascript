// const myNums=[1,2,3,4,5,6,7,8,9,10]
// myNums.forEach((item)=>{
//     //console.log(item)
// })

// let new_nums=myNums.filter((item)=>item>5)
// console.log(new_nums)

// const new_nums=[]
// myNums.forEach((item)=>{
//     if(item>5)
//         new_nums.push(item)
// }
// )
// console.log(new_nums)


// Chaining of array methods
//----------using multiple array methods together----------------
// const newNums=myNums.map((item)=>item+10).map((item)=>item*2).filter((item)=>item>30); 
// console.log(newNums)

//-------reduce method---------
const myNums=[1,2,3,4,5]
const sum=myNums.reduce(function(acc,current){
    console.log(`acc:${acc} current:${current}`);
    return acc+current
},0)
console.log(`Final Sum: ${sum}`);

//--using arrow function--
const total=myNums.reduce((acc,current)=>acc+current,0)

console.log(`Total Sum: ${total}`);

const shoppingCart=[
    {productId:1, productName:'Mobile', price:12000},
    {productId:2, productName:'Laptop', price:22000},
    {productId:3, productName:'Tablet', price:15000},
    {productId:4, productName:'Smart Watch', price:8000},
    {productId:5, productName:'Headphones', price:3000},
    {productId:6, productName:'Charger', price:1500},
]

const totalAmount=shoppingCart.reduce((acc,current)=>acc+current.price,0)
console.log(`Total Amount; ${totalAmount}`);