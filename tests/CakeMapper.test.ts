import { CSVCakeMapper } from "../src/mappers/Cake.mapper";
import { Cake } from "../src/model/Cake.model";
import { CakeBuilder } from "../src/model/builders/cake.builder";
import { ICakeValidator } from "../src/validators/CakeValidator";

class MockCakeValidator implements ICakeValidator {
    validate(data: any): void {
        if (!data) throw new Error("Data cannot be null or undefined");
        if (!data[1]) throw new Error("Type is required");
        if (isNaN(Number(data[4]))) throw new Error("Size must be a number");
    }
}

describe("CSVCakeMapper - Full Coverage Tests", () => {
    let mapper: CSVCakeMapper;

    beforeEach(() => {
        mapper = new CSVCakeMapper(new MockCakeValidator());
    });

    it("should map full CSV array to Cake correctly", () => {
        const csvData = [
            "id123", "Birthday Cake", "Chocolate", "Cream", "8", "2",
            "Buttercream", "Vanilla", "Sprinkles", "Red", "Happy Birthday",
            "Round", "Nuts", "Strawberries", "Box"
        ];
        const cake: Cake = mapper.map(csvData);

        expect(cake.getType()).toBe("Birthday Cake");
        expect(cake.getSize()).toBe(8);
        expect(cake.getLayers()).toBe(2);
        expect(cake.getPackagingType()).toBe("Box");
    });

    it("should map CSV with empty optional fields", () => {
        const csvData = [
            "id123", "Cake", "", "", "5", "1",
            "", "", "", "", "", "", "", "", ""
        ];
        const cake: Cake = mapper.map(csvData);

        expect(cake.getFlavor()).toBe("");
        expect(cake.getFilling()).toBe("");
        expect(cake.getSize()).toBe(5);
    });

    it("should throw error on missing required type", () => {
        const csvData = ["id123", "", "Chocolate", "Cream", "8", "2"];
        expect(() => mapper.map(csvData)).toThrow("Type is required");
    });

    it("should throw error on invalid size", () => {
        const csvData = ["id123", "Cake", "Chocolate", "Cream", "abc", "2"];
        expect(() => mapper.map(csvData)).toThrow("Size must be a number");
    });

    it("should ignore extra fields in CSV", () => {
        const csvData = [
            "id123", "Cupcake", "Chocolate", "Cream", "4", "1",
            "Buttercream", "Chocolate", "Sprinkles", "Red", "Congrats",
            "Round", "None", "Cherries", "Cup", "Extra1", "Extra2"
        ];
        const cake = mapper.map(csvData);
        expect(cake.getType()).toBe("Cupcake");
        expect(cake.getPackagingType()).toBe("Cup");
    });

    it("should reverse map Cake to CSV correctly", () => {
        const cake: Cake = CakeBuilder.newBuilder()
            .setType("Wedding Cake")
            .setFlavor("Vanilla")
            .setFilling("Buttercream")
            .setSize(12)
            .setLayers(3)
            .setFrostingType("Fondant")
            .setFrostingFlavor("Almond")
            .setDecorationType("Flowers")
            .setDecorationColor("White")
            .setCustomMessage("Congrats")
            .setShape("Square")
            .setAllergies("None")
            .setSpecialIngredients("Raspberries")
            .setPackagingType("Box")
            .build();

        const csvArray = mapper.reverseMap(cake);
        expect(csvArray).toEqual([
            "Wedding Cake","Vanilla","Buttercream","12","3",
            "Fondant","Almond","Flowers","White","Congrats",
            "Square","None","Raspberries","Box"
        ]);
    });

   it("should throw error if input data is null", () => {
    expect(() => mapper.map(null as unknown as string[])).toThrow("Data cannot be null or undefined");
});

it("should throw error if input data is undefined", () => {
    expect(() => mapper.map(undefined as unknown as string[])).toThrow("Data cannot be null or undefined");
});

});
