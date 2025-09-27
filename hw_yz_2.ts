// Task 1: Calculate area of rectangle
let rectLength = 2;
let rectWidth = 4;
let rectArea = rectLength * rectWidth;
rectArea = rectLength * rectWidth;
console.log('The area of the rectangle is ' + rectArea);

// Task 2: Calculate BMI
let bodyWeight = 65;
let bodyHeight = 1.65
let BMI = bodyWeight / (bodyHeight * bodyHeight);
console.log('BMI is ' + BMI);

// Task 3: Convert Celsius to Fahrenheit
let celsiusTemp = 18;
let fahrenheitTemp = (9 / 5) * celsiusTemp + 32;
console.log(celsiusTemp + 'C is equal to ' + fahrenheitTemp + 'F');

// Task 4: Age Check with Boolean
let age = 25;
let isAdult = age >= 18;
console.log('Is adult: ' + isAdult);

// Task 5: String Concatenation
let userName = 'example1'
let domenName = '@gmail.com'
let email = userName + domenName;
console.log('Users email is ' + email);

// Task 6: Age Check with Strict Equality
let userAge = 18;
let requiredAge = 18;
let hasAccess = userAge === requiredAge;
console.log(hasAccess);

// Task 7: Strict Equality with Different Types
let userInput = '18';
let actualAge = 18;
let isEqualLoose = userInput == actualAge;
let isEqualStrict = userInput === actualAge;
console.log(isEqualLoose);
console.log(isEqualStrict);

//Task 8: Type Conversion from String to Number
let stringNumber = '2025';
let converNumber = Number(stringNumber);
console.log('String value is ' + stringNumber);
console.log('Converted Number is ' + converNumber);

// Task 9: Type Conversion from Number to String
let valueNumber = 2000;
let strNumber = String(valueNumber);
console.log('Value number is ' + valueNumber);
console.log('StringNumber is ' + strNumber);



// Task 10 (Advanced): String Cleanup & Character Access
// no need be submitted but convenient to have in one file
let exampleString = ' Today is Friday '
let cleanedString = exampleString.trim();
console.log('Cleaned string: [' + cleanedString + ']');
console.log('The first charecter of string: ' + cleanedString.charAt(0));
console.log('The last charecter of string: ' + cleanedString.charAt(cleanedString.length - 1));
console.log('Cleaned string in upper case: ' + cleanedString.toUpperCase());
console.log('Cleaned string in lower case: ' + cleanedString.toLowerCase());


