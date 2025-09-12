import { CakeBuilder } from "../src/model/builders/cake.builder";
import { Cake } from "../src/model/Cake.model";

jest.mock("../src/util/logger", () => ({
  error: jest.fn(),
}));

describe("CakeBuilder", () => {
  const requiredProps = {
    type: "Birthday",
    flavor: "Chocolate",
    filling: "Vanilla Cream",
    size: 12,
    layers: 2,
    frostingType: "Buttercream",
    frostingFlavor: "Chocolate",
    decorationType: "Sprinkles",
    decorationColor: "Red",
    customMessage: "Happy Birthday!",
    shape: "Round",
    allergies: "Nuts",
    specialIngredients: "Organic flour",
    packagingType: "Box",
  };

   beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should build a Cake with all properties set", () => {
    const cake = new CakeBuilder()
      .setType(requiredProps.type)
      .setFlavor(requiredProps.flavor)
      .setFilling(requiredProps.filling)
      .setSize(requiredProps.size)
      .setLayers(requiredProps.layers)
      .setFrostingType(requiredProps.frostingType)
      .setFrostingFlavor(requiredProps.frostingFlavor)
      .setDecorationType(requiredProps.decorationType)
      .setDecorationColor(requiredProps.decorationColor)
      .setCustomMessage(requiredProps.customMessage)
      .setShape(requiredProps.shape)
      .setAllergies(requiredProps.allergies)
      .setSpecialIngredients(requiredProps.specialIngredients)
      .setPackagingType(requiredProps.packagingType)
      .build();

    expect(cake).toBeInstanceOf(Cake);
    expect(cake).toMatchObject(requiredProps);
  });

  it("should throw an error if any required property is missing", () => {
    const builder = new CakeBuilder()
      .setType(requiredProps.type)
      .setFlavor(requiredProps.flavor); 

    expect(() => builder.build()).toThrow("Missing required property");
  });

  it("should support method chaining", () => {
    const builder = new CakeBuilder();
    const result = builder
      .setType("Wedding")
      .setFlavor("Strawberry")
      .setFilling("Cream");
    expect(result).toBeInstanceOf(CakeBuilder);
  });

  it("should respect default value for layers (1) if not set", () => {
    const cake = new CakeBuilder()
      .setType(requiredProps.type)
      .setFlavor(requiredProps.flavor)
      .setFilling(requiredProps.filling)
      .setSize(requiredProps.size)
      .setFrostingType(requiredProps.frostingType)
      .setFrostingFlavor(requiredProps.frostingFlavor)
      .setDecorationType(requiredProps.decorationType)
      .setDecorationColor(requiredProps.decorationColor)
      .setCustomMessage(requiredProps.customMessage)
      .setShape(requiredProps.shape)
      .setAllergies(requiredProps.allergies)
      .setSpecialIngredients(requiredProps.specialIngredients)
      .setPackagingType(requiredProps.packagingType)
      .build();

    expect(cake.getLayers()).toBe(1);
  });

  it("should allow overriding layers after default is set", () => {
    const cake = new CakeBuilder()
      .setType(requiredProps.type)
      .setFlavor(requiredProps.flavor)
      .setFilling(requiredProps.filling)
      .setSize(requiredProps.size)
      .setLayers(4)
      .setFrostingType(requiredProps.frostingType)
      .setFrostingFlavor(requiredProps.frostingFlavor)
      .setDecorationType(requiredProps.decorationType)
      .setDecorationColor(requiredProps.decorationColor)
      .setCustomMessage(requiredProps.customMessage)
      .setShape(requiredProps.shape)
      .setAllergies(requiredProps.allergies)
      .setSpecialIngredients(requiredProps.specialIngredients)
      .setPackagingType(requiredProps.packagingType)
      .build();

    expect(cake.getLayers()).toBe(4);
  });

  it("should throw error if size is missing or invalid", () => {
    const builder = new CakeBuilder()
      .setType(requiredProps.type)
      .setFlavor(requiredProps.flavor)
      .setFilling(requiredProps.filling)
      .setFrostingType(requiredProps.frostingType)
      .setFrostingFlavor(requiredProps.frostingFlavor)
      .setDecorationType(requiredProps.decorationType)
      .setDecorationColor(requiredProps.decorationColor)
      .setCustomMessage(requiredProps.customMessage)
      .setShape(requiredProps.shape)
      .setAllergies(requiredProps.allergies)
      .setSpecialIngredients(requiredProps.specialIngredients)
      .setPackagingType(requiredProps.packagingType);

    expect(() => builder.build()).toThrow("Missing required property");
  });
});
