// Q1. Print numbers from 1 to 10 using for loop.
for(let i=1;i<=10;i++){
    console.log(i);
}

// Q2. Print numbers from 10 to 1
for(let i=10;i>=1;i--){
    console.log(i);
}

// Q3. Print your name 5 times.
for(let i=1;i<=5;i++){
    console.log("Adil Patel");
}

// Q4. Print all even numbers from 1 to 20.
for(let i=1;i<=20;i++){
    if(i%2==0){
        console.log(i);
    }
}
// Q5. Print all odd numbers from 1 to 20.
for(let i=1;i<=20;i++){
    if(i%2!=0){
        console.log(i);
    }
}

// Q6. Print the multiplication table of 5.
for(let i=1;i<=10;i++){
    console.log(i*5);
}

// Q7. Find the sum of numbers from 1 to 10.
let sum=0;
for(let i=1;i<=10;i++){
    sum=sum+i;
}
console.log("sum = "+sum);

// Q8. Find the sum of even numbers from 1 to 50.
let sum=0;
for(let i=1;i<=10;i++){
    if(i%2==0){
        sum=sum+i;
    }
}
console.log("sum = "+sum);

// Q9. Find the sum of odd numbers from 1 to 50.
let sum=0;
for(let i=1;i<=10;i++){
    if(i%2!=0){
        sum=sum+i;
    }
}
console.log("sum = "+sum);


// Q10. Print the multiplication table of a user-input number.
let table=prompt("Enter you want table :");
for(let i=1;i<=10;i++){
    console.log(table*i);
}

// Q11. Print squares of numbers from 1 to 10
for(let i=1;i<=10;i++){
    console.log(i*i)
}

// Q12. Print cubes of numbers from 1 to 10.
for(let i=1;i<=10;i++){
    console.log(i*i*i)
}

// Q13. Take a number and calculate its factorial.
//Example: 5 = 120
fact=1;
for(let i=1;i<=5;i++){
    fact=fact*i;
}
console.log(fact);

// Q14. 6. Take a number and count its digits.
//Example: 12345 = 5
let num='12345';
let count=num.length;
console.log(count);

// Q15. ake a number and calculate the sum of its digits.
//Example: 1234 = 10
let num=1234;
let sum=0;
while (num > 0){
    let digit=num%10
    sum=sum+digit;
    num=Math.floor(num/10);
}
console.log(sum);