import { CSVCakeMapper } from "../src/mappers/Cake.mapper";
import { Cake } from "../src/model/Cake.model";
import { CakeBuilder } from "../src/model/builders/cake.builder";

describe("CSVCakeMapper - Comprehensive Tests", () => {
    let mapper: CSVCakeMapper;

    beforeEach(() => {
        mapper = new CSVCakeMapper();
    });

    it("should map CSV array to Cake correctly", () => {
        const csvData = [
            "id123",
            "Birthday Cake",
            "Chocolate",
            "Cream",
            "8",
            "2",
            "Buttercream",
            "Vanilla",
            "Sprinkles",
            "Red",
            "Happy Birthday",
            "Round",
            "Nuts",
            "Strawberries",
            "Box"
        ];

        const cake: Cake = mapper.map(csvData);

        expect(cake.getType()).toBe("Birthday Cake");
        expect(cake.getFlavor()).toBe("Chocolate");
        expect(cake.getFilling()).toBe("Cream");
        expect(cake.getSize()).toBe(8);
        expect(cake.getLayers()).toBe(2);
        expect(cake.getFrostingType()).toBe("Buttercream");
        expect(cake.getFrostingFlavor()).toBe("Vanilla");
        expect(cake.getDecorationType()).toBe("Sprinkles");
        expect(cake.getDecorationColor()).toBe("Red");
        expect(cake.getCustomMessage()).toBe("Happy Birthday");
        expect(cake.getShape()).toBe("Round");
        expect(cake.getAllergies()).toBe("Nuts");
        expect(cake.getSpecialIngredients()).toBe("Strawberries");
        expect(cake.getPackagingType()).toBe("Box");
    });

    it("should reverse map Cake to CSV array correctly", () => {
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
            .setCustomMessage("Congratulations")
            .setShape("Square")
            .setAllergies("None")
            .setSpecialIngredients("Raspberries")
            .setPackagingType("Box")
            .build();

        const csvArray = mapper.reverseMap(cake);

        expect(csvArray).toEqual([
            "Wedding Cake",
            "Vanilla",
            "Buttercream",
            "12",
            "3",
            "Fondant",
            "Almond",
            "Flowers",
            "White",
            "Congratulations",
            "Square",
            "None",
            "Raspberries",
            "Box"
        ]);
    });

    it("should ignore extra fields in CSV array when mapping", () => {
    const csvData = [
        "id123",
        "Cupcake",       
        "Chocolate",     
        "Cream",        
        "4",             
        "1",             
        "Buttercream",   
        "Chocolate",     
        "Sprinkles",     
        "Red",           
        "Congrats",    
        "Round",      
        "None",        
        "Cherries",      
        "Cup",          
        "ExtraField1", 
        "ExtraField2"   
    ];

    const cake = mapper.map(csvData);

    expect(cake.getType()).toBe("Cupcake");
    expect(cake.getPackagingType()).toBe("Cup");
});
});
