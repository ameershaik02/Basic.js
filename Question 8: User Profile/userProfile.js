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