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
console.log(getAgeCategory(10));      //'Child'
console.log(getAgeCategory(16));     // 'Teenager'
console.log(getAgeCategory(35));    // 'Adult'
console.log(getAgeCategory(75));   // 'Senior'
