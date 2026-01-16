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
console.log(valid);      // true