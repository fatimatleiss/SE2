import { CakeBuilder } from "../src/model/builders/cake.builder";
import { Cake } from "../src/model/Cake.model";

describe("CakeBuilder", () => {
  it("should build a Cake with all properties set", () => {
    const cake = CakeBuilder.newBuilder()
      .setType("Birthday")
      .setFlavor("Chocolate")
      .setFilling("Cream")
      .setSize(10)
      .setLayers(2)
      .setFrostingType("Buttercream")
      .setFrostingFlavor("Vanilla")
      .setDecorationType("Sprinkles")
      .setDecorationColor("Red")
      .setCustomMessage("Happy Birthday!")
      .setShape("Round")
      .setAllergies("Nuts")
      .setSpecialIngredients("Organic")
      .setPackagingType("Box")
      .build();

    expect(cake).toBeInstanceOf(Cake);
    expect(cake.getType()).toBe("Birthday");
    expect(cake.getSize()).toBe(10);
    expect(cake.getLayers()).toBe(2);
    expect(cake.getCustomMessage()).toBe("Happy Birthday!");
  });

  it("should build a Cake even if customMessage is undefined", () => {
    const cake = CakeBuilder.newBuilder()
      .setType("Wedding")
      .setFlavor("Vanilla")
      .setFilling("Jam")
      .setSize(12)
      .setLayers(3)
      .setFrostingType("Fondant")
      .setFrostingFlavor("Chocolate")
      .setDecorationType("Flowers")
      .setDecorationColor("White")
      // no customMessage
      .setShape("Square")
      .setAllergies("None")
      .setSpecialIngredients("Gluten-Free")
      .setPackagingType("Tray")
      .build();

    expect(cake.getCustomMessage()).toBeUndefined();
  });
});
