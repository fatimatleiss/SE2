import { CakeValidator } from "../src/validators/CakeValidator";

describe("CakeValidator", () => {
  let validator: CakeValidator;

  beforeEach(() => {
    validator = new CakeValidator();
  });

  const validCake = {
    type: "Birthday",
    flavor: "Chocolate",
    filling: "Cream",
    size: 10,
    layers: 2,
    frostingType: "Buttercream",
    frostingFlavor: "Vanilla",
    decorationType: "Sprinkles",
    decorationColor: "Red",
    shape: "Round",
    allergies: "Nuts",
    specialIngredients: "Organic",
    packagingType: "Box",
    customMessage: "Happy Birthday!"
  };

  it("should validate a correct cake without throwing", () => {
    expect(() => validator.validate(validCake)).not.toThrow();
  });

  it("should throw if input is not an object", () => {
    expect(() => validator.validate(null)).toThrow("Input must be a valid object");
    expect(() => validator.validate("string")).toThrow("Input must be a valid object");
    expect(() => validator.validate(123)).toThrow("Input must be a valid object");
  });

  it("should throw if a required string field is missing", () => {
    const cake: any = { ...validCake };
    delete cake.flavor;
    expect(() => validator.validate(cake)).toThrow("Missing required field: flavor");
  });

  it("should throw if a required string field is empty or whitespace", () => {
    const cake: any = { ...validCake, type: "   " };
    expect(() => validator.validate(cake)).toThrow("Field cannot be empty or whitespace: type");
  });

  it("should throw if a required string field exceeds 255 chars", () => {
    const cake: any = { ...validCake, flavor: "a".repeat(256) };
    expect(() => validator.validate(cake)).toThrow("Field too long: flavor, max length is 255");
  });

  it("should throw if a required number field is missing", () => {
    const cake: any = { ...validCake };
    delete cake.size;
    expect(() => validator.validate(cake)).toThrow("Missing required field: size");
  });

  it("should throw if a number field is not a number", () => {
    const cake: any = { ...validCake, size: "large" };
    expect(() => validator.validate(cake)).toThrow("Invalid type for field: size, expected number");
  });

  it("should throw if size is out of range", () => {
    const cake: any = { ...validCake, size: 0 };
    expect(() => validator.validate(cake)).toThrow("Size must be between 1 and 100");

    cake.size = 101;
    expect(() => validator.validate(cake)).toThrow("Size must be between 1 and 100");
  });

  it("should throw if layers are out of range", () => {
    const cake: any = { ...validCake, layers: 0 };
    expect(() => validator.validate(cake)).toThrow("Layers must be between 1 and 20");

    cake.layers = 21;
    expect(() => validator.validate(cake)).toThrow("Layers must be between 1 and 20");
  });

  it("should throw if customMessage is not a string", () => {
    const cake: any = { ...validCake, customMessage: 123 };
    expect(() => validator.validate(cake)).toThrow("Invalid type for field: customMessage, expected string");
  });

  it("should throw if customMessage is empty or whitespace", () => {
    const cake: any = { ...validCake, customMessage: "   " };
    expect(() => validator.validate(cake)).toThrow("Custom message cannot be empty or whitespace");
  });

  it("should throw if customMessage is longer than 100 chars", () => {
    const cake: any = { ...validCake, customMessage: "a".repeat(101) };
    expect(() => validator.validate(cake)).toThrow("Custom message too long, max length is 100");
  });

  it("should pass if customMessage is undefined or null", () => {
    const cake1: any = { ...validCake, customMessage: undefined };
    const cake2: any = { ...validCake, customMessage: null };
    expect(() => validator.validate(cake1)).not.toThrow();
    expect(() => validator.validate(cake2)).not.toThrow();
  });

  it("should throw if a required string field is not a string", () => {
  const cake: any = { ...validCake, flavor: 123 };  
  expect(() => validator.validate(cake)).toThrow(
    "Invalid type for field: flavor, expected string"
  );

  const cake2: any = { ...validCake, type: true }; 
  expect(() => validator.validate(cake2)).toThrow(
    "Invalid type for field: type, expected string"
  );

  const cake3: any = { ...validCake, decorationType: {} }; 
  expect(() => validator.validate(cake3)).toThrow(
    "Invalid type for field: decorationType, expected string"
  );
});

});
