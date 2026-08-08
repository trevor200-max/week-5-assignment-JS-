//ARRAYS
//Numbers Array
const numbers = [12,5,8,20,15,3,9]

// No:1 .Print every element

for (let num of numbers ){
    console.log(num)
}

// No:2 .Find the number

let sum = 0

for (let num  of numbers){
    sum += num
}
console.log(sum)

//No:3 .Smallest number

let Smallest = numbers[0]

for (let num of numbers){
    if (num < Smallest){
       Smallest = num
    }
}

console.log(Smallest)

//No:4 .Average

let Sum = 0

for (let num of numbers){
    Sum += num
}

let average = Sum /
numbers.length
console.log(average)

//Fruits array
const fruits = ['apple','banana','orange','mango']

//Method 1 (splice)

let index =
fruits.indexOf('orange')

if (index !== -1){
    fruits.splice(index, 1)
}
console.log(fruits)

//Method 2 (filter)

const newFruits = 
fruits.filter(fruit => fruit !== 'orange')

console.log(newFruits)

//Prices Array

const prices = [250,400,150,300]

const discounted =
prices.map(price => price * 0.9)

console.log(discounted)


//FUNCTION 
//function 1 (Even or Odd)

function evenOrOdd(num){
    if (num % 2 === 0){
       return 'even'
    } else {
       return 'odd'
    }
}
console.log(evenOrOdd(10))

//functiion 2 (Prime Number)

function isPrime(num) {
    if (num < 2) return false

    for (let i = 2; i < num; i++){
       if (num % i === 0){
          return false
       }
    }
    return true
}
console.log(isPrime(17))


//OBJECT Example (Student Registration System)

const students = [
    {
        name:'john Chima',
        department:'computer science',
        level:200,
        courses:['CSC201','CSC202'],
        email:'john@example.com',
        isRegistered:true
    },
    {
        name:'Mary Ugwu',
        department:'computer science',
        level:100,
        courses:['CSC101','MTH101'],
        email:'mary@example.com',
        isRegistered:true
    },
    {
        name:'David Paul',
        department:'Mathematics',
        level:300,
        courses:['MTH301','STA301'],
        email:'david@example.com',
        isRegistered:false
    },
    {
        name:'Grace Ann',
        department:'Physics',
        level:200,
        courses:['PHY201','MTH201'],
        email:'grace@example.com',
        isRegistered:true
    },
    {
        name:'Samuel Obi',
        department:'Chemistry',
        level:400,
        courses:['CHM401','BIO401'],
        email:'samuel@example.com',
        isRegistered:false
    }
]

console.log(students)