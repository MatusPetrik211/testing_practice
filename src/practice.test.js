const practice = require("./practice");
const capitalize = practice.capitalize;
const reverseString = practice.reverseString;


describe("test capitalize function",() => {
  test("capitalizes first letter of word", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("Hello")).toBe("Hello");
  });

  test("handles empty string and space", () => {
    expect(capitalize("")).toBe("");
    expect(capitalize(" ")).toBe(" ");
  });

  test("handles single character", () => {
    expect(capitalize("o")).toBe("O");
  });

  test("throws error when input is not of string type", () => {
    expect(() => capitalize(123)).toThrow("Input must be a string");
    expect(() => capitalize(undefined)).toThrow("Input must be a string");
    expect(() => capitalize(null)).toThrow("Input must be a string");
  });
});

describe("test reverseString function", () => {
  test("passing test", () => {
    expect(reverseString("Hello")).not.toBe("Blue");
  });

  test("reverses word", () => {
    expect(reverseString("Hello")).toBe("olleH");
    expect(reverseString("Xanax")).toBe("xanaX");
    expect(reverseString("blue")).toBe("eulb");
  });

  test("reverse sentence", () => {
    expect(reverseString("My name is Peter")).toBe("reteP si eman yM");
    expect(reverseString("Hello how are you?")).toBe("?uoy era woh olleH");
  });

  test("empty string", () => {
    expect(reverseString("")).toBe("");
  });

  test("throws error when input is not of string type", () => {
    expect(() => reverseString(123)).toThrow("Input must be a string");
    expect(() => reverseString(undefined)).toThrow("Input must be a string");
    expect(() => reverseString(null)).toThrow("Input must be a string");
  });
});