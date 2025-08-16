//1. Function for each operation

// Absolute Value
function absoluteValue(value) {
    return Math.abs(value);
}

//Power Calculation
function calculatePower(base, exponent) {
    return Math.pow(base, exponent);
}

// Square Root
function calculateSquareRoot(num) {
    return Math.sqrt(num);
}

// Maximum Finder

function findMaxAndMin(...numbers) {
    let obj = {

            max : Math.max(...numbers),
            min : Math.min(...numbers)

    }
    return obj;
}

// Random Number in Range

function getRandomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Custom Rounding

function roundToDecimals(num, decimals) {
    return Number(num.toFixed(decimals));
}

//2. Test each function with sample inputs to ensure it works as intended

console.log("Absolute Value of -45.67 is : " + absoluteValue(-45.67));
console.log("5 raised to the power of 3 is : " + calculatePower(5, 3));
console.log("Square Root of 144 is: " + calculateSquareRoot(144));
console.log("Max number and Min number from the given set of numbers are: " + findMaxAndMin(3,78,-12,0.5,27));
console.log("Random number between the range 1 to 50 is: " + getRandomInRange(1, 50));
console.log("Round to two for the decimal number: " + roundToDecimals(23.67891, 2));

//3.  Combine the individual functions into a single "calculator" program where the user can select an operation and input the required values.
//4.  Test the calculator by performing the following:

const readLineSync = require('readline-sync');

let operation = readLineSync.question(" Select operation \n 1. Calculate Absolute Value \n 2. Calculate Power \n 3. Calculate SquareRoot \n 4. Find Max \n 5. Find Min \n 6. Find Random number \n 7. Custom Rounding \n\n");

if (operation === "1") {
    let value = readLineSync.question(" Enter a number to calculate Absolute value: ");
    console.log("Absolute Value of " + value + " is : " + absoluteValue(value));

}

if (operation === "2") {
    let base = readLineSync.question(" Enter a base to calculate power: ");
    let exponent = readLineSync.question(" Enter an exponent to calculate power: ");
    console.log(" The calculated power of : " + base + "to the power" + exponent + " is : " + calculatePower(base, exponent));
    
}

if (operation === "3") {
    let num = readLineSync.question(" Enter the number for Squareroot: ");
    console.log = (" The Squareroot of: " + num + " is: " + calculateSquareRoot(num));
    
}

if (operation === "4") {
      let num = readLineSync.question(" Enter the sequence of numbers to find Max and Min value: ");
        let numbers = num.split(",").map(Number);
        console.log(numbers);

        let result = findMaxAndMin(...numbers);
        console.log (`The Max of [${numbers}] is : ${result.max}, and the Min [${numbers}] is : ${result.min}`);

}

if (operation === "5") {
      let num = readLineSync.question(" Enter the sequence of numbers to find Min value: ");
        let numbers = num.split(",").map(Number);
        console.log(numbers);

    console.log(" The Max of: " + num + " is: " + findMin(...numbers));

}

if (operation === "6") {
    let min = readLineSync.question(" Enter the min to calculate Random number: ");
    let max = readLineSync.question(" Enter the max to calculate Random number : ");
    console.log(" The Random number in the range " + min + " to " +  max + "is: " + getRandomInRange(min, max));
    
}

if (operation === "7") {
    let num = readLineSync.questionFloat(" Enter the number to get Round: ");
    let decimals = readLineSync.questionInt(" Enter the number of decimal places: ");
    console.log(" The Decimal number " + num + " is rounded to " +  decimals + "is: " + roundToDecimals(num, decimals));
    
}




