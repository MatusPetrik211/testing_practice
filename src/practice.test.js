const practice = require("./practice");
const capitalize = practice.capitalize;
const reverseString = practice.reverseString;
const calculator = practice.calculator;
const caesarCipher = practice.caesarCipher;
const analyzeArray = practice.analyzeArray;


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

describe("test calculator object", () => {
  test("test if calc object is defined", () => {
    expect(calculator).toBeDefined();
  });

  test("test add", () => {
    expect(calculator.add(2, 2)).toBe(4);
    expect(calculator.add(-2, -2)).toBe(-4);
    expect(calculator.add(0, 2000)).toBe(2000);
    expect(calculator.add(-41, 42)).toBe(1);
    expect(calculator.add(16, 4)).toBe(20);
    expect(calculator.add(-4.1, 3.1)).toBeCloseTo(-1);
  });

  test("test subtract", () => {
    expect(calculator.subtract(2, 2)).toBe(0);
    expect(calculator.subtract(-2, -2)).toBe(0);
    expect(calculator.subtract(0, 2000)).toBe(-2000);
    expect(calculator.subtract(-41, 42)).toBe(-83);
    expect(calculator.subtract(16, 4)).toBe(12);
    expect(calculator.subtract(-2.5, 2.5)).toBeCloseTo(-5);
  });

  test("test multiply", () => {
    expect(calculator.multiply(2, 2)).toBe(4);
    expect(calculator.multiply(-2, -2)).toBe(4);
    expect(calculator.multiply(0, 2000)).toBe(0);
    expect(calculator.multiply(-41, 42)).toBe(-1722);
    expect(calculator.multiply(16, 4)).toBe(64);
    expect(calculator.multiply(3.5, 2)).toBeCloseTo(7);
  });

  test("test divide", () => {
    expect(calculator.divide(2, 2)).toBe(1);
    expect(calculator.divide(-2, -2)).toBe(1);
    expect(calculator.divide(0, 2000)).toBe(0);
    expect(calculator.divide(16, 4)).toBe(4);
    expect(calculator.divide(16, 5)).toBeCloseTo(3.2);

    // check division by zero
    expect(() => calculator.divide(13, 0)).toThrow("Divisor must not be equal to zero");
  });
});

describe("test caesarCipher function", () => {
  test("basic test", () => {
    expect(caesarCipher("abcdefgh", 1)).toBe("bcdefghi");
    expect(caesarCipher("abc", 0)).toBe("abc");
    expect(caesarCipher("pqrpqr", 2)).toBe("rstrst");
  });

  test("wrapping alphabet test", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("abz", 1)).toBe("bca");
    expect(caesarCipher("zzzz", 26)).toBe("zzzz");
    expect(caesarCipher("zzzz", 27)).toBe("aaaa");
    expect(caesarCipher("asfdnasfgll", 89)).toBe("ldqoyldqrww");
  });

  test("case preservation test", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
    expect(caesarCipher("XyZ", 3)).toBe("AbC");
    expect(caesarCipher("ZZZz", 26)).toBe("ZZZz");
    expect(caesarCipher("GJHMcv", 30)).toBe("KNLQgz");
  });

  test("punctuation test", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
    expect(caesarCipher("HEllo this is test SENTENCE!!!", 30)).toBe("LIpps xlmw mw xiwx WIRXIRGI!!!");
    expect(caesarCipher("    ", 0)).toBe("    ");
    expect(caesarCipher("DSADAS!!!4444FFDSGSDD", 30)).toBe("HWEHEW!!!4444JJHWKWHH");
  });

  test("error tests", () => {
    expect(() => caesarCipher("abc", -1)).toThrow("Key must be bigger or equal to zero");
    expect(() => caesarCipher(" ")).toThrow("Missing input");
  });
});

describe("test analyzeArray function", () => {
  test("basic test", () => {
    expect(analyzeArray([1, 2, 3])).toEqual({average: 2, min: 1, max: 3, length: 3});
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({average: 4, min: 1, max: 8, length: 6});
  });

  test("empty array", () => {
    expect(() => analyzeArray([])).toThrow("Array cant be empty");
  });

  test("wrong input", () => {
    expect(() => analyzeArray()).toThrow("Wrong input");
    expect(() => analyzeArray(2)).toThrow("Wrong input");
  });
});