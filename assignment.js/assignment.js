// Question 1: Temperature Converter

function convertTemperature(celsius) {
    let Fahrenheit = ((celsius * 9 / 5) + 32);

    let result = `${celsius}°C = ${Fahrenheit}°F`;

    return result
}

let message = convertTemperature(0);    // '0°C = 32°F'
console.log(message);
console.log(convertTemperature(25)); // '25°C = 77°F'
console.log(convertTemperature(100));    // '100°C = 212°F'


// Question 2: Age Category

function getAgeCategory(age) {
    if (age < 13) {
        return 'child';
    }
    if (age >= 13 && age <= 19) {
        return 'Teenager';
    }
    if (age >= 20 && age <= 59) {
        return 'Adult';
    }
    if (age >= 60) {
        return 'Senior';
    }
}
console.log(getAgeCategory(16));   // 'Teenager'
console.log(getAgeCategory(35));   // 'Adult'
console.log(getAgeCategory(75));  // 'Senior'

// Question 3: Calculator

function calculator(num1, num2, operator) {
    if (operator === 'add') {
        return num1 + num2;
    }
    if (operator === 'sub') {
        return num1 - num2;
    }
    if (operator === 'mult') {
        return num1 * num2;
    }
    if (operator === 'div') {
        return num1 / num2;
    }
}
console.log(calculator(4, 5, 'add'));      // 9
console.log(calculator(4, 5, 'sub'));     // -1
console.log(calculator(4, 5, 'mult'));   // 20
console.log(calculator(4, 5, 'div'));   // 0.8


// Question 4: Discount Calculator

function applyDiscount(price, discountPercent) {
    let discount = (discountPercent / 100) * price;
    let original = price;
    let final = (original - discount);

    return {
        discount,
        original,
        final
    };
}
console.log(applyDiscount(500, 20));     // { discount: 100, original: 500, final: 400 }
console.log(applyDiscount(1000, 10));   // { discount: 100, original: 1000, final: 900 }

//Question 5: Grade Checker

function checkGrade(marks) {
    let grade =
        marks >= 90 ? 'Grade: A, Status: Pass' :
            marks >= 80 ? 'Grade: B, Status: Pass' :
                marks >= 70 ? 'Grade: C, Status: Pass' :
                    marks >= 60 ? 'Grade: D, Status: Pass, student passed' :
                        'Grade: F, Status: Fail';

    return grade;
}
console.log(checkGrade(94));         // 'Grade: A, Status: Pass'
console.log(checkGrade(81));        // 'Grade: B, Status: Pass'
console.log(checkGrade(79));       // 'Grade: C, Status: Pass'
console.log(checkGrade(60));      // 'Grade: D, Status: Pass, student passed'
console.log(checkGrade(59));     // 'Grade: F, Status: Fail'

//Question 6: Product Info

function createProduct(name, price, inStock) {
    return {
        name: name,
        price: price,
        inStock: inStock,
        display: `₹${price}`,
        status: inStock === true ? 'Available' :
            'Out of Stock',
    };
}
console.log(createProduct("Laptop", 50000, true));
console.log(createProduct("Mouse", 500, false));


// Question 7: Array Operations

function arrayInfo(arr) {
    let length = arr.length;
    let first = arr[0];
    let last = arr[arr.length - 1];
    let isEmpty = arr.length === 0;

    return {
        length,
        first,
        last,
        isEmpty
    };
}

console.log(arrayInfo([10, 20, 30, 40]));     // { length: 4, first: 10, last: 40, isEmpty: false }
console.log(arrayInfo([5]));                 // { length: 1, first: 5, last: 5, isEmpty: false }
console.log(arrayInfo([]));                 // { length: 0, first: undefined, last: undefined, isEmpty: true }


//Question 8: User Profile

function createUserProfile(firstName, lastName, age, city) {
    let Name = firstName.concat(" ", lastName);
    let isAdult = age > 18 ? 'true' : 'false';
    let profileSummary = `${Name},${age} years old, from ${city}`;

    return {
        Name: Name,
        age: age,
        city: city,
        isAdult: isAdult,
        profileSummary: profileSummary,
    };
}
console.log(createUserProfile('john', 'Doe', 25, 'Mumbai'));         // Name: 'john Doe', age:25, city: 'Mumbai', isAdult: 'true', profileSummary: 'john Doe,25 years old, from mumbai'
console.log(createUserProfile('Sara', 'Khan', 16, 'Delhi'));

// Question 9

const x = 10;
const y = 20;
const result1 = x + y;
const result2 = `${x} +${y}`;
const result3 = `${x} +${y} =${x + y}`;
console.log(result1);
console.log(result2);
console.log(result3);
console.log(typeof result1);
console.log(typeof result2);


/* Answers:

Line 1:  30;
Line 2:  10 + 20;
Line 3:  10 + 20 = 30;
Line 4:  number;
Line 5:  string;
*/


// Question 10

const user = {
    name: "Alice",
    age: 20
};
const age = 25;
console.log(user.name);
console.log(user.age);
console.log(age);
user.age = 21;
console.log(user.age);
const isAdult = user.age >= 18 ? "Yes" : "No";
console.log(isAdult);



/* Answers :

Line 1:'Alice';
Line 2:20;
Line 3:25;
Line 4:21;
Line 5:Yes;

*/

// Question 11: Email Validator

function validateEmail(email) {
    if (!email.includes('@') || !email.includes('.')) {
        return false;
    }
    if (email.length === 0) {
        return false;
    }
    return true;
}
let valid = validateEmail('ameer@1234.gmail');
console.log(valid);


// Question 12: String Formatter

function formatName(firstName, lastName) {
    let final = (((firstName.concat(" ", lastName)).toUpperCase()).trim());
    return final;
}
console.log(formatName("john", "doe"));           //'JOHN DOE'
console.log(formatName(" sarah ", " khan "));    //'SARAH   KHAN'
console.log(formatName("mike", "smith"));       //'MIKE SMITH'

// Question 13: Shopping Cart Manager
const cart = [];

function manageCart(action, item) {
    switch (action) {
        case 'add':
            cart.push(item);
            break;
        case 'remove':
            cart.pop();
            break;
        case 'addFirst':
            cart.unshift(item);
            break;
        case 'removeFirst':
            cart.shift();
            break;
        default:
            console.log("invalid action");
    }
    return cart;
}

console.log(manageCart('add', 'mouse'));
console.log(manageCart('add', 'keyboard'));
console.log(manageCart('add', 'monitor'));
console.log(manageCart('remove'));
console.log(manageCart('addFirst', 'cables'));
console.log(manageCart('removeFirst'));


// Question 14: Word Counter

function countWords(sentence) {
    let result = ((sentence.split(" ")).length);
    return result;
}
let count = countWords('html css javaScript');
console.log(count);    // 3

// Question 15: Array Manipulator

function arrayOperations(arr1, arr2) {
    let arr = (arr1.concat(arr2));
    let combinedString = arr.join(",")
    let length = arr.length;
    let include = arr.includes('Apple');
    return {
        include,
        arr,
        length,
        combinedString,
    };
}
let array = arrayOperations(['Apple', 'Banana'], ['Mango', 'Orange']);
console.log('combined:', array.arr)
console.log('combinedString:', array.combinedString);
console.log('hasApple:', array.include);
console.log('length:', array.length);

/* output :
    
'combined:' [ 'Apple', 'Banana', 'Mango', 'Orange' ]
'combinedString:'Apple,Banana,Mango,Orange'
'hasApple:' true
'length:' 4
*/

// Bonus Question 

function evenOrOdd(number) {
    if (number % 2 === 0) {
        return 'even';
    }
    else {
        return 'odd';
    }
}
let evenorodd = evenOrOdd(5);
console.log(evenorodd);   //odd