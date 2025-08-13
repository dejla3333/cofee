// let userInput1 = prompt("Enter your name:");

// if (userInput1 && userInput1.trim() !== "") {
//   console.log('Hello,! How are you today?');
// } else {
//   console.log("You didn't enter a valid name.");
// }


// let userInput = prompt("Enter a number between 1 and 10:");

// if (userInput !== null) {
//   let number = parseInt(userInput);

//   if (number >= 1 && number <= 10) {
//     console.log("You entered a valid number: " + number);
//   } else {
//     console.log("Invalid number. Please enter a number between 1 and 10.");
//   }
// } else {
//   console.log("You cancelled the input.");
// }

// function grret(){
//    console.log("hello wolld")
// }
//  grret();

// تعریف تابع addTwo که ۲ واحد به عدد اضافه می‌کند
function addTwo(num) {
  return num + 2;
}

// تعریف تابع multiplyByThree که عدد را در ۳ ضرب می‌کند
function multiplyByThree(num) {
  return num * 3;
}


let initialValue = 5;
let step1 = addTwo(initialValue);      // step1 = 7
let finalResult = multiplyByThree(step1); // finalResult = 21
console.log(finalResult);              // Output: 21

// یا به صورت کوتاه:
console.log(multiplyByThree(addTwo(5))); // Output: 21