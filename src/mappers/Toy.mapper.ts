import { Toy } from "../model/Toy.model";
import { IMapper } from "./IMapper";
import { ToyBuilder } from "../model/builders/Toy.builder";

export class XMLToyMapper implements IMapper<string[], Toy> {
    map(data: string[]): Toy {
        return new ToyBuilder()
            .setType(data[0])
            .setAgeGroup(data[1])
            .setBrand(data[2])
            .setMaterial(data[3])
            .setBatteryRequired(data[4])
            .setEducational(data[5])
            .build();
    }

    reverseMap(toy: Toy): string[] {
        return [
            toy.getType(),
            toy.getAgeGroup(),
            toy.getBrand(),
            toy.getMaterial(),
            toy.getBatteryRequired(),
            toy.getEducational()
        ];
    }
}
