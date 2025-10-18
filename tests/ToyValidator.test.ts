import { ToyValidator } from "../src/validators/ToyValidator";

describe("ToyValidator", () => {
  let validator: ToyValidator;

  beforeEach(() => {
    validator = new ToyValidator();
  });

  const validToy = {
    Type: "Action Figure",
    AgeGroup: "3-5",
    Brand: "ToyBrand",
    Material: "Plastic",
    BatteryRequired: "No",
    Educational: "Yes",
    customNote: "Limited edition"
  };

  it("should pass with a valid toy", () => {
    expect(() => validator.validate(validToy)).not.toThrow();
  });

  it("should throw if input is not an object", () => {
    expect(() => validator.validate(null)).toThrow("Input must be a valid object");
    expect(() => validator.validate(123)).toThrow("Input must be a valid object");
    expect(() => validator.validate("string")).toThrow("Input must be a valid object");
  });

  it("should throw if a required field is missing", () => {
    for (const field of ["Type", "AgeGroup", "Brand", "Material", "BatteryRequired", "Educational"]) {
      const toy: any = { ...validToy };
      delete toy[field];
      expect(() => validator.validate(toy)).toThrow(`Missing required field: ${field}`);
    }
  });

  it("should throw if a required field is not a string", () => {
    for (const field of ["Type", "AgeGroup", "Brand", "Material", "BatteryRequired", "Educational"]) {
      const toy: any = { ...validToy, [field]: 123 };
      expect(() => validator.validate(toy)).toThrow(`Invalid type for field: ${field}, expected string`);
    }
  });

  it("should throw if a required field is empty or whitespace", () => {
    for (const field of ["Type", "AgeGroup", "Brand", "Material", "BatteryRequired", "Educational"]) {
      const toy: any = { ...validToy, [field]: "   " };
      expect(() => validator.validate(toy)).toThrow(`Field cannot be empty or whitespace: ${field}`);
    }
  });

  it("should throw if a required field exceeds 255 characters", () => {
    const longString = "a".repeat(256);
    for (const field of ["Type", "AgeGroup", "Brand", "Material", "BatteryRequired", "Educational"]) {
      const toy: any = { ...validToy, [field]: longString };
      expect(() => validator.validate(toy)).toThrow(`Field too long: ${field}, max length is 255`);
    }
  });

  it("should pass if customNote is missing or null", () => {
    const toy1: any = { ...validToy };
    delete toy1.customNote;
    expect(() => validator.validate(toy1)).not.toThrow();

    const toy2: any = { ...validToy, customNote: null };
    expect(() => validator.validate(toy2)).not.toThrow();
  });
});