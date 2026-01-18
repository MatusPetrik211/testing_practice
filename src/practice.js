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

module.exports = {
    capitalize,
    reverseString,
};