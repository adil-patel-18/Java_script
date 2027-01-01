/*
// simple functions quations
// Q1. Create a function and print your name.
function name(){
    console.log("Adil Patel");
}
name();

// Q2. Create a function to print "Hello JavaScript".
function print(){
    console.log("Hello JavaScript");
}
print();

// Q3. Create a function to add two numbers.
function add(){
    console.log(2+3);
}
add();

// Q4. Create a function to subtract two numbers.
function sub(){
    console.log(2-3);
}
sub();

// Q5. Create a function that takes one number
// and prints its square.
function square(num){
    console.log(num**2);
}
square(4);

// Q6. Create a function that takes two numbers
// and returns their multiplication.
function mul(a,b){
    return a*b;
} 
console.log(mul(2,3));

// Q7. Create a function that takes three numbers
// and returns their sum.
function sum(a,b,c){
    return a+b+c;
} 
console.log(sum(2,3,5));

// Q8. Create a function that takes one number
// and returns its cube.
function cube(n){
    return n**3;
}
console.log(cube(3));
*/
//               Arrow Functions

// Q6. Create an arrow function to add two numbers.
const add = ()=>{
    console.log(2+3);
}
add();

// Q7. Create an arrow function to calculate
// the square of a number.
const square= (num)=>{
    return num**2;
}
console.log(square(4));

// Q8. Create an arrow function to calculate
// the cube of a number.
const cube= (num)=>{
    return num**3;
}
console.log(cube(4));

// Q9. Create an arrow function to check
// whether a number is positive or negative.
const number=(n) => {
    if(n >= 0){
        console.log("positive");
    }else{
        console.log("negative");
    }
}
number(-8);

