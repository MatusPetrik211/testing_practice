function capitalize(str) {
    if (typeof str !== "string") {
        throw("Input must be a string")
    }

    return str ? `${str[0].toUpperCase()}${str.slice(1)}`: str;
}

function reverseString(str) {
    if (typeof str !== "string") {
        throw("Input must be a string")
    }

    return str.split("").reverse("").join("");
}

const calculator = {
    add: function(a, b) {
        return a + b;
    },

    subtract: function(a, b) {
        return a - b;
    },

    multiply: function(a, b) {
        return a * b;
    },

    divide: function(a, b) {
        if (b === 0) {
            throw("Divisor must not be equal to zero");
        }

        return a / b;
    }
}

function caesarCipher(str, key) {
    if (typeof str === "undefined" || typeof key == "undefined") {
        throw("Missing input");
    }
    if (key < 0) {
        throw("Key must be bigger or equal to zero");
    }

    const alphabetLower = "abcdefghijklmnopqrstuvwxyz";
    const alphabetUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let cipherText = "";

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (!alphabetLower.includes(char) && !alphabetUpper.includes(char)) {
            cipherText += char
            continue
        }

        if (char === char.toLowerCase()) {
            let indexOfChar = alphabetLower.indexOf(char);
            cipherText += alphabetLower[(indexOfChar + key) % 26];
        } else {
            let indexOfChar = alphabetUpper.indexOf(char);
            cipherText += alphabetUpper[(indexOfChar + key) % 26];
        }
    }

    return cipherText
} 

function analyzeArray(arr) {
    if (!Array.isArray(arr)) {
        throw("Wrong input")
    }

    if (arr.length === 0) {
        throw("Array cant be empty")
    }

    return {
        average: arr.reduce((sum, curr) => curr + sum) / arr.length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length
    }
}

module.exports = {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray,
};