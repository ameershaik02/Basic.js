function convertTemperature(celsius) {
    let Fahrenheit = ((celsius * 9 / 5) + 32);

    let result = `${celsius}°C = ${Fahrenheit}°F`;

    return result
}

console.log(convertTemperature(0));       // '0°C = 32°F'
console.log(convertTemperature(25));      // '25°C = 77°F'
console.log(convertTemperature(100));    // '100°C = 212°F'
