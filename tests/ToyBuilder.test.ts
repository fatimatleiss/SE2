import { ToyBuilder } from "../src/model/builders/Toy.builder";
import { Toy } from "../src/model/Toy.model";

jest.mock("../src/util/logger", () => ({
  error: jest.fn(),
}));

describe("ToyBuilder", () => {
    const requiredProps = {
        type: "Action Figure",
        ageGroup: "6+",
        brand: "Hasbro",
        material: "Plastic",
        batteryRequired: "No",
        educational: "Yes",
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should build a Toy with all properties set", () => {
        const toy = new ToyBuilder()
            .setType(requiredProps.type)
            .setAgeGroup(requiredProps.ageGroup)
            .setBrand(requiredProps.brand)
            .setMaterial(requiredProps.material)
            .setBatteryRequired(requiredProps.batteryRequired)
            .setEducational(requiredProps.educational)
            .build();

        expect(toy).toBeInstanceOf(Toy);
        expect(toy).toMatchObject(requiredProps);
    });
    it("should throw an error if any required property is missing", () => {
        const builder = new ToyBuilder()
            .setType(requiredProps.type)
            .setAgeGroup(requiredProps.ageGroup);

        expect(() => builder.build()).toThrow("Missing required property");
    });
    it("should support method chaining", () => {
        const builder = new ToyBuilder();
        const result = builder
            .setType("Action Figure")
            .setAgeGroup("6+")
            .setBrand("Hasbro");
        expect(result).toBeInstanceOf(ToyBuilder);
    });
    it("should throw if a property is set to an empty string", () => {
        const builder = new ToyBuilder()
            .setType("")
            .setAgeGroup(requiredProps.ageGroup)
            .setBrand(requiredProps.brand)
            .setMaterial(requiredProps.material)
            .setBatteryRequired(requiredProps.batteryRequired)
            .setEducational(requiredProps.educational);

        expect(() => builder.build()).toThrow("Missing required property");
    });
});