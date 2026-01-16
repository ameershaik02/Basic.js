function formatName(firstName, lastName) {
    let fullName = firstName.concat(" ", lastName);
    let convert = fullName.toUpperCase();
    let trim = convert.trim();

    return trim;
}

let name = formatName('ameer', 'hassan');
console.log(name)

function formatName(firstName, lastName) {
    let final = (((firstName.concat(" ", lastName)).toUpperCase()).trim());
    return final;
}
console.log(formatName("john", "doe"));           //'JOHN DOE'
console.log(formatName(" sarah ", " khan "));    //'SARAH   KHAN'
console.log(formatName("mike", "smith"));       //'MIKE SMITH'