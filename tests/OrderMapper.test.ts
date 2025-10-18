import { OrderMapper } from "../src/mappers/Order.mapper";
import { IOrder } from "../src/model/IOrder.model";
import { IItem, ItemCategory } from "../src/model/IItem";
import { Toy } from "../src/model/Toy.model";
import { ToyBuilder } from "../src/model/builders/Toy.builder";
import { IMapper } from "../src/mappers/IMapper";

class MockToyMapper implements IMapper<string[] | Record<string, any>, IItem> {
  map(data: string[] | Record<string, any>): IItem {
    if (Array.isArray(data)) {
      return new ToyBuilder()
        .setType(data[1])
        .setAgeGroup(data[2])
        .setBrand(data[3])
        .setMaterial(data[4])
        .setBatteryRequired(data[5])
        .setEducational(data[6])
        .build();
    } else {
      return new ToyBuilder()
        .setType(data.Type)
        .setAgeGroup(data.AgeGroup)
        .setBrand(data.Brand)
        .setMaterial(data.Material)
        .setBatteryRequired(data.BatteryRequired)
        .setEducational(data.Educational)
        .build();
    }
  }

  reverseMap(item: IItem): string[] | Record<string, any> {
    const toy = item as Toy;
    if (toy.getType() === "Puzzle") {
      // Default array case
      return [
        toy.getType(),
        toy.getAgeGroup(),
        toy.getBrand(),
        toy.getMaterial(),
        toy.getBatteryRequired(),
        toy.getEducational(),
      ];
    } else {
      // Return object case for coverage of reverseMap’s else branch
      return {
        Type: toy.getType(),
        AgeGroup: toy.getAgeGroup(),
        Brand: toy.getBrand(),
        Material: toy.getMaterial(),
        BatteryRequired: toy.getBatteryRequired(),
        Educational: toy.getEducational(),
      };
    }
  }
}

describe("OrderMapper - Unit Tests", () => {
  let mapper: OrderMapper<string[] | Record<string, any>>;

  beforeEach(() => {
    mapper = new OrderMapper<string[] | Record<string, any>>(new MockToyMapper());
  });

  it("should map CSV row (array) into IOrder correctly", () => {
    const csvRow = [
      "O123",
      "Action Figure", "6-8", "Hasbro", "Plastic", "Yes", "Yes",
      "29.99",
      "5",
    ];

    const order: IOrder = mapper.map(csvRow);
    expect(order.getId()).toBe("O123");
    expect(order.getPrice()).toBe(29.99);
    expect(order.getQuantity()).toBe(5);

    const item = order.getItems();
    expect(item.getCategory()).toBe(ItemCategory.TOY);

    const toy = item as Toy;
    expect(toy.getType()).toBe("Action Figure");
    expect(toy.getAgeGroup()).toBe("6-8");
    expect(toy.getBrand()).toBe("Hasbro");
  });

  it("should map object data into IOrder correctly (covers lines 18–24)", () => {
    const objData = {
      OrderID: "O999",
      Type: "Robot",
      AgeGroup: "12+",
      Brand: "Lego",
      Material: "Plastic",
      BatteryRequired: "No",
      Educational: "Yes",
      Price: "199.99",
      Quantity: "2",
    };

    const order = mapper.map(objData);
    expect(order.getId()).toBe("O999");
    expect(order.getPrice()).toBe(199.99);
    expect(order.getQuantity()).toBe(2);

    const toy = order.getItems() as Toy;
    expect(toy.getType()).toBe("Robot");
    expect(toy.getBrand()).toBe("Lego");
    expect(toy.getEducational()).toBe("Yes");
  });

  it("should throw an error for unsupported data types", () => {
    expect(() => mapper.map("invalid" as any)).toThrow("Unsupported data format for OrderMapper");
  });

  it("should reverseMap IOrder into CSV row correctly (array case)", () => {
    const toy: Toy = ToyBuilder.newBuilder()
      .setType("Puzzle")
      .setAgeGroup("10+")
      .setBrand("Ravensburger")
      .setMaterial("Wood")
      .setBatteryRequired("No")
      .setEducational("Yes")
      .build();

    const order: IOrder = {
      getId: () => "O456",
      getPrice: () => 49.99,
      getQuantity: () => 10,
      getItems: () => toy,
    } as IOrder;

    const row = mapper.reverseMap(order);
    expect(row).toEqual([
      "O456",
      "Puzzle", "10+", "Ravensburger", "Wood", "No", "Yes",
      "49.99",
      "10",
    ]);
  });

  it("should reverseMap IOrder into object correctly (covers line 48)", () => {
    const toy: Toy = ToyBuilder.newBuilder()
      .setType("Robot")
      .setAgeGroup("12+")
      .setBrand("Lego")
      .setMaterial("Plastic")
      .setBatteryRequired("No")
      .setEducational("Yes")
      .build();

    const order: IOrder = {
      getId: () => "O789",
      getPrice: () => 99.99,
      getQuantity: () => 3,
      getItems: () => toy,
    } as IOrder;

    const result = mapper.reverseMap(order);
    expect(result).toMatchObject({
      id: "O789",
      Type: "Robot",
      Brand: "Lego",
      price: 99.99,
      quantity: 3,
    });
  });
});
