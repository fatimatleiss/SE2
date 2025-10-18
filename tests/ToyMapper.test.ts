import { XMLToyMapper } from "../src/mappers/Toy.mapper";
import { Toy } from "../src/model/Toy.model";
import { ToyBuilder } from "../src/model/builders/Toy.builder";
import { ToyValidator } from "../src/validators/ToyValidator";

describe("XMLToyMapper (Integration Test)", () => {
  let validator: ToyValidator;
  let mapper: XMLToyMapper;

  const validToyData = {
    Type: "Car",
    AgeGroup: "3-5",
    Brand: "Lego",
    Material: "Plastic",
    BatteryRequired: "No",
    Educational: "Yes",
  };

  beforeEach(() => {
    validator = new ToyValidator();
    mapper = new XMLToyMapper(validator);
  });

  describe("map()", () => {
    it("should map valid data to a Toy instance", () => {
      const toy = mapper.map(validToyData);

      expect(toy).toBeInstanceOf(Toy);
      expect(toy.getType()).toBe("Car");
      expect(toy.getAgeGroup()).toBe("3-5");
      expect(toy.getBrand()).toBe("Lego");
      expect(toy.getMaterial()).toBe("Plastic");
      expect(toy.getBatteryRequired()).toBe("No");
      expect(toy.getEducational()).toBe("Yes");
    });

    it("should throw an error when missing a required field", () => {
      const invalidData = {
        Type: "Car",
        AgeGroup: "3-5",
        Brand: "Lego",
      };

expect(() => mapper.map(invalidData)).toThrow(/Missing required field/i);
    });
  });

  describe("reverseMap()", () => {
    it("should convert Toy instance back to plain object", () => {
      const toy = mapper.map(validToyData);
      const obj = mapper.reverseMap(toy);

      expect(obj).toEqual(validToyData);
    });
  });
});
