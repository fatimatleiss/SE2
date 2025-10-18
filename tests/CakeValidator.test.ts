import { CakeValidator } from "../src/validators/CakeValidator";

describe("CakeValidator", () => {
  let validator: CakeValidator;

  beforeEach(() => {
    validator = new CakeValidator();
  });

  const validRow = [
    "", // index 0 unused
    "Birthday",         // Type
    "Chocolate",        // Flavor
    "Cream",            // Filling
    "10",               // Size
    "2",                // Layers
    "Buttercream",      // FrostingType
    "Vanilla",          // FrostingFlavor
    "Sprinkles",        // DecorationType
    "Red",              // DecorationColor
    "Happy Birthday!",  // CustomMessage
    "Round",            // Shape
    "Nuts",             // Allergies
    "Organic",          // SpecialIngredients
    "Box"               // PackagingType
  ];

  it("should validate a correct cake row without throwing", () => {
    expect(() => validator.validate(validRow)).not.toThrow();
  });

  it("should throw if input is not an array", () => {
    expect(() => validator.validate(null as any)).toThrow("Input must be an array");
    expect(() => validator.validate("string" as any)).toThrow("Input must be an array");
    expect(() => validator.validate(123 as any)).toThrow("Input must be an array");
  });

  it("should throw if row has less than 15 columns", () => {
    expect(() => validator.validate(validRow.slice(0, 10))).toThrow("CSV row must have at least 15 columns");
  });

  it("should throw if a required string field is missing", () => {
    const row = [...validRow];
    row[2] = undefined as any;  
    expect(() => validator.validate(row)).toThrow("Missing required field: Flavor");
  });

  it("should throw if a required string field is empty or whitespace", () => {
    const row = [...validRow];
    row[1] = "   "; 
    expect(() => validator.validate(row)).toThrow("Field Type cannot be empty or whitespace");
  });

  it("should throw if a required string field exceeds 255 chars", () => {
    const row = [...validRow];
    row[2] = "a".repeat(256); 
    expect(() => validator.validate(row)).toThrow("Field Flavor too long, max length is 255");
  });

  it("should throw if a required number field is missing", () => {
    const row = [...validRow];
    row[4] = undefined as any;  
    expect(() => validator.validate(row)).toThrow("Missing required field: Size");
  });

  it("should throw if a number field is not a number", () => {
    const row = [...validRow];
    row[4] = "large";  
    expect(() => validator.validate(row)).toThrow("Invalid number for Size");
  });

  it("should throw if size is out of range", () => {
    const row = [...validRow];
    row[4] = "0";
    expect(() => validator.validate(row)).toThrow("Size must be between 1 and 100");
    row[4] = "101";
    expect(() => validator.validate(row)).toThrow("Size must be between 1 and 100");
  });

  it("should throw if layers are out of range", () => {
    const row = [...validRow];
    row[5] = "0";
    expect(() => validator.validate(row)).toThrow("Layers must be between 1 and 20");
    row[5] = "21";
    expect(() => validator.validate(row)).toThrow("Layers must be between 1 and 20");
  });

  it("should throw if customMessage is not a string", () => {
    const row = [...validRow];
    row[10] = 123 as any;
    expect(() => validator.validate(row)).toThrow("Custom message must be a string");
  });

  it("should throw if customMessage is longer than 100 chars", () => {
    const row = [...validRow];
    row[10] = "a".repeat(101);
    expect(() => validator.validate(row)).toThrow("Custom message too long, max length is 100");
  });

  it("should pass if customMessage is undefined or null or empty", () => {
    const row1 = [...validRow];
    row1[10] = undefined as any;
    expect(() => validator.validate(row1)).not.toThrow();

    const row2 = [...validRow];
    row2[10] = null as any;
    expect(() => validator.validate(row2)).not.toThrow();

    const row3 = [...validRow];
    row3[10] = "";
    expect(() => validator.validate(row3)).not.toThrow();
  });

  it("should throw if a required string field is not a string", () => {
    const row = [...validRow];
    row[2] = 123 as any;  
    expect(() => validator.validate(row)).toThrow("Invalid type for Flavor, expected string");

    const row2 = [...validRow];
    row2[1] = true as any;  
    expect(() => validator.validate(row2)).toThrow("Invalid type for Type, expected string");

    const row3 = [...validRow];
    row3[8] = {} as any; 
    expect(() => validator.validate(row3)).toThrow("Invalid type for DecorationType, expected string");
  });
});