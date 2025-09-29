import { BookValidator } from "../src/validators/BookValidator";

describe("BookValidator - Comprehensive Tests", () => {
  let validator: BookValidator;

  const requiredFields = [
    "bookTitle",
    "author",
    "genre",
    "format",
    "language",
    "publisher",
    "specialEdition",
    "packaging",
  ];

  const validBook = {
    bookTitle: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    format: "Hardcover",
    language: "English",
    publisher: "Secker & Warburg",
    specialEdition: "Yes",
    packaging: "Boxed",
    customNote: "Limited Edition",
  };

  beforeEach(() => {
    validator = new BookValidator();
  });

  it("should pass for a valid book object", () => {
    expect(() => validator.validate(validBook)).not.toThrow();
  });

  it("should throw if input is not an object", () => {
    expect(() => validator.validate(null)).toThrow("Input must be a valid object");
    expect(() => validator.validate(123)).toThrow("Input must be a valid object");
    expect(() => validator.validate("string")).toThrow("Input must be a valid object");
  });

  it("should throw if required fields are missing", () => {
    for (const field of requiredFields) {
      const book = { ...validBook };
      delete book[field as keyof typeof book];
      expect(() => validator.validate(book)).toThrow(`Missing required field: ${field}`);
    }
  });

  it("should throw if required fields are not strings", () => {
    for (const field of requiredFields) {
      const book = { ...validBook, [field]: 123 };
      expect(() => validator.validate(book)).toThrow(
        `Invalid type for field: ${field}, expected string`
      );
    }
  });

  it("should throw if required fields are empty or whitespace", () => {
    for (const field of requiredFields) {
      const book = { ...validBook, [field]: "   " };
      expect(() => validator.validate(book)).toThrow(
        `Field cannot be empty or whitespace: ${field}`
      );
    }
  });

  it("should throw if required fields exceed 255 characters", () => {
    const longString = "a".repeat(256);
    for (const field of requiredFields) {
      const book = { ...validBook, [field]: longString };
      expect(() => validator.validate(book)).toThrow(
        `Field too long: ${field}, max length is 255`
      );
    }
  });

  it("should throw if customNote is invalid type", () => {
    const book = { ...validBook, customNote: 123 };
    expect(() => validator.validate(book)).toThrow(
      "Invalid type for field: customNote, expected string"
    );
  });

  it("should throw if customNote is empty or whitespace", () => {
    const book = { ...validBook, customNote: "   " };
    expect(() => validator.validate(book)).toThrow(
      "customNote cannot be empty or whitespace"
    );
  });

  it("should throw if customNote exceeds 100 characters", () => {
    const book = { ...validBook, customNote: "a".repeat(101) };
    expect(() => validator.validate(book)).toThrow(
      "customNote too long, max length is 100"
    );
  });

  it("should pass if customNote is missing or null", () => {
  const bookWithoutNote = { ...validBook, customNote: undefined };
expect(() => validator.validate(bookWithoutNote)).not.toThrow();

    const bookWithNullNote = { ...validBook, customNote: null };
    expect(() => validator.validate(bookWithNullNote)).not.toThrow();
  });
});
