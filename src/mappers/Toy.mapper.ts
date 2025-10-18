import { Toy } from "../model/Toy.model";
import { IMapper } from "./IMapper";
import { ToyBuilder } from "../model/builders/Toy.builder";
import { IToyValidator } from "../validators/ToyValidator";

export class XMLToyMapper implements IMapper<Record<string, unknown>, Toy> {

    constructor(private validator: IToyValidator) {}

    map(data: Record<string, unknown>): Toy {
        this.validator.validate(data);

        return new ToyBuilder()
            .setType(String(data.Type))
            .setAgeGroup(String(data.AgeGroup))
            .setBrand(String(data.Brand))
            .setMaterial(String(data.Material))
            .setBatteryRequired(String(data.BatteryRequired))
            .setEducational(String(data.Educational))
            .build();
    }

    reverseMap(toy: Toy): Record<string, unknown> {
        return {
            Type: toy.getType(),
            AgeGroup: toy.getAgeGroup(),
            Brand: toy.getBrand(),
            Material: toy.getMaterial(),
            BatteryRequired: toy.getBatteryRequired(),
            Educational: toy.getEducational()
        };
    }
}
