// String manipulation functions

// Validates that an argument is a string with one or more characters
const validateString = (str) => typeof str === "string" && str.length;

// Returns new string with first character capitalized
const capitalize = (str) => {
    if (!validateString(str)) throw new Error("str must be a string with 1 or more characters");
    return str[0].toUpperCase() + str.slice(1);
}

// Returns a new string with characters reversed
const reverse = (str) => {
    if (!validateString(str)) throw new Error("str must be a string with 1 or more characters");
    return str.split("").reverse().join("");
}

// Returns boolean true or false if a substring is found in a string
const contains = (str, substr) => {
    if (!validateString(str)) throw new Error("str must be a string with 1 or more characters");
    if (!validateString(substr)) throw new Error("str must be a string with 1 or more characters");
    return str.includes(substr);
}

module.exports = { validateString, capitalize, reverse, contains };