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