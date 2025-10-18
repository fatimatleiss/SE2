import { ToyBuilder } from "../src/model/builders/Toy.builder";
import { Toy } from "../src/model/Toy.model";

describe("ToyBuilder", () => {
  const props = {
    type: "Action Figure",
    ageGroup: "6+",
    brand: "Hasbro",
    material: "Plastic",
    batteryRequired: "No",
    educational: "Yes",
  };

  it("should build a Toy with all properties set", () => {
    const toy = new ToyBuilder()
      .setType(props.type)
      .setAgeGroup(props.ageGroup)
      .setBrand(props.brand)
      .setMaterial(props.material)
      .setBatteryRequired(props.batteryRequired)
      .setEducational(props.educational)
      .build();

    expect(toy).toBeInstanceOf(Toy);
    expect(toy.getType()).toBe(props.type);
    expect(toy.getAgeGroup()).toBe(props.ageGroup);
    expect(toy.getBrand()).toBe(props.brand);
    expect(toy.getMaterial()).toBe(props.material);
    expect(toy.getBatteryRequired()).toBe(props.batteryRequired);
    expect(toy.getEducational()).toBe(props.educational);
  });

  it("should allow building a Toy with partial properties", () => {
    const toy = new ToyBuilder()
      .setType("Puzzle")
      .setBrand("Ravensburger")
      .build();

    expect(toy).toBeInstanceOf(Toy);
    expect(toy.getType()).toBe("Puzzle");
    expect(toy.getBrand()).toBe("Ravensburger");
    expect(toy.getAgeGroup()).toBeUndefined();
    expect(toy.getMaterial()).toBeUndefined();
  });

  it("should support method chaining", () => {
    const builder = new ToyBuilder();
    const result = builder
      .setType("Action Figure")
      .setAgeGroup("6+")
      .setBrand("Hasbro");

    expect(result).toBeInstanceOf(ToyBuilder);
  });

  it("should allow empty strings or any value for properties", () => {
    const toy = new ToyBuilder()
      .setType("")
      .setAgeGroup(" ")
      .setBrand("123")
      .build();

    expect(toy.getType()).toBe("");
    expect(toy.getAgeGroup()).toBe(" ");
    expect(toy.getBrand()).toBe("123");
  });
});
