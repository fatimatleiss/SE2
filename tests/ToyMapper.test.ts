import { XMLToyMapper } from "../src/mappers/Toy.mapper";
import { ToyBuilder } from "../src/model/builders/Toy.builder";
import { Toy } from "../src/model/Toy.model";

describe("XMLToyMapper - Parsed XML Mapping Tests", () => {
  let mapper: XMLToyMapper;

  beforeEach(() => {
    mapper = new XMLToyMapper();
  });

  it("should map parsed XML array to Toy correctly", () => {
    const xmlData = ["Action Figure", "6-8", "Hasbro", "Plastic", "Yes", "Yes"];
    const toy: Toy = mapper.map(xmlData);

    expect(toy.getType()).toBe("Action Figure");
    expect(toy.getAgeGroup()).toBe("6-8");
    expect(toy.getBrand()).toBe("Hasbro");
    expect(toy.getMaterial()).toBe("Plastic");
    expect(toy.getBatteryRequired()).toBe("Yes");
    expect(toy.getEducational()).toBe("Yes");
  });

  it("should reverse map Toy to array correctly", () => {
    const toy: Toy = ToyBuilder.newBuilder()
      .setType("Doll")
      .setAgeGroup("3-5")
      .setBrand("Barbie")
      .setMaterial("Plastic")
      .setBatteryRequired("No")
      .setEducational("No")
      .build();

    const xmlArray = mapper.reverseMap(toy);

    expect(xmlArray).toEqual(["Doll", "3-5", "Barbie", "Plastic", "No", "No"]);
  });

  it("should ignore extra elements in parsed XML array", () => {
    const xmlData = ["Puzzle", "10+", "Ravensburger", "Wood", "No", "Yes", "Extra1", "Extra2"];
    const toy: Toy = mapper.map(xmlData);

    expect(toy.getType()).toBe("Puzzle");
    expect(toy.getAgeGroup()).toBe("10+");
    expect(toy.getBrand()).toBe("Ravensburger");
    expect(toy.getMaterial()).toBe("Wood");
    expect(toy.getBatteryRequired()).toBe("No");
    expect(toy.getEducational()).toBe("Yes");
  });

  it("should allow empty strings in XML array", () => {
    const xmlData = ["", "", "", "", "", ""];
    const toy: Toy = mapper.map(xmlData);

    expect(toy.getType()).toBe("");
    expect(toy.getAgeGroup()).toBe("");
    expect(toy.getBrand()).toBe("");
    expect(toy.getMaterial()).toBe("");
    expect(toy.getBatteryRequired()).toBe("");
    expect(toy.getEducational()).toBe("");
  });
});
