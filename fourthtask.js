//  Task 1 
// Smart Attendance Checker

function examEntry(attendance, feesPaid) {
    if (attendance >= 75 && feesPaid === true) {
        console.log("Allowed for Exam");
    } else {
        console.log("Not Allowed");
    }
}

examEntry(80, true);


// Task 2
// Mobile Password Strength Checker

let password = "Abc12345";

let hasNumber = false;
let hasUpper = false;

for (let ch of password) {

    if (ch >= "0" && ch <= "9") {
        hasNumber = true;
    }

    if (ch >= "A" && ch <= "Z") {
        hasUpper = true;
    }
}

if (password.length >= 8 && hasNumber && hasUpper) {
    console.log("Strong Password");
} else {
    console.log("Weak Password");
}


// Task 3
// Find Second Largest Number

let arr = [10,50,80,20,90,70];

let largest = 0;
let secondLargest = 0;

for (let num of arr) {

    if (num > largest) {
        secondLargest = largest;
        largest = num;
    }

    else if (num > secondLargest && num != largest) {
        secondLargest = num;
    }
}

console.log("Second Largest:", secondLargest);


// Task 4
// Bus Seat Booking System

let seats = [false,false,false,false,false,false,false,false,false,false];

let seatNumber = 4;

if (seats[seatNumber-1] === true) {
    console.log("Seat Already Booked");
}
else {
    seats[seatNumber-1] = true;
    console.log("Seat Booked Successfully");
}


// Task 5
// ATM Cash Withdraw Logic

function withdraw(amount){

    let balance = 10000;

    if(amount > balance || balance - amount < 1000){
        return "Insufficient Balance";
    }

    return "Withdraw Success";
}

console.log(withdraw(9500));


// Task 6
// Product Search Engine

let products = ["iphone","samsung","realme","oppo"];

let search = "realme";

let found = false;

for(let item of products){

    if(item.toLowerCase() === search.toLowerCase()){
        found = true;
    }
}

if(found){
    console.log("Product Found");
}
else{
    console.log("Product Not Found");
}


//Task 7 
// Voting Eligibility System

let age = 20;
let voterId = true;
let citizenship = "Indian";

if(age >= 18){

    if(voterId && citizenship === "Indian"){
        console.log("Eligible to Vote");
    }

    else{
        console.log("Not Eligible");
    }

}
else{
    console.log("Not Eligible");
}


//  Task 8 
// Online Food Order Bill

function calculateBill(foodPrice,gst,delivery,discount){

    let total = foodPrice + gst + delivery - discount;

    return "Total Bill : ₹" + total;
}

console.log(calculateBill(400,30,50,30));


//  Task 9 
// Reverse Word Without reverse()

let word = "javascript";

let reversed = "";

for(let i=word.length-1;i>=0;i--){

    reversed += word[i];
}

console.log(reversed);


// Task 10
// Mini Instagram Like System

let liked = false;

let totalLikes = 100;

function likePost(){

    liked = !liked;

    liked
    ? console.log("Liked ❤️")
    : console.log("Like 🤍");

    liked ? totalLikes++ : totalLikes--;

    console.log("Total Likes:",totalLikes);
}

likePost();
likePost();