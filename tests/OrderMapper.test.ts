import { CSVOrderMapper } from "../src/mappers/Order.mapper";
import { IMapper } from "../src/mappers/IMapper";
import { IItem } from "../src/model/IItem";
import { IOrder } from "../src/model/IOrder.model";

describe("CSVOrderMapper", () => {
  let mockItemMapper: jest.Mocked<IMapper<string[], IItem>>;
  let mapper: CSVOrderMapper;

  const fakeItem: IItem = {
    getName: () => "Test Item",
    getCategory: () => "Category A",
  } as unknown as IItem;

  const fakeOrder: IOrder = {
    getId: () => "order123",
    getPrice: () => 99.5,
    getQuantity: () => 3,
    getItems: () => fakeItem,
  } as unknown as IOrder;

  beforeEach(() => {
    mockItemMapper = {
      map: jest.fn(),
      reverseMap: jest.fn(),
    } as unknown as jest.Mocked<IMapper<string[], IItem>>;

    mapper = new CSVOrderMapper(mockItemMapper);
  });

  describe("map", () => {
    it("should correctly map CSV data to an IOrder", () => {
      const csvData = [
        "order123",    
        "item-name",  
        "item-cat", 
        "99.5",       
        "3"         
      ];

      mockItemMapper.map.mockReturnValue(fakeItem);

      const order = mapper.map(csvData);

      expect(order.getId()).toBe("order123");
      expect(order.getPrice()).toBe(99.5);
      expect(order.getQuantity()).toBe(3);
      expect(order.getItems()).toBe(fakeItem);

      expect(mockItemMapper.map).toHaveBeenCalledWith(csvData);
    });

    it("should parse price and quantity correctly from CSV data", () => {
      const csvData = ["id1", "someItem", "someCat", "120.75", "10"];
      mockItemMapper.map.mockReturnValue(fakeItem);

      const order = mapper.map(csvData);

      expect(order.getPrice()).toBeCloseTo(120.75);
      expect(order.getQuantity()).toBe(10);
    });
  });

  describe("reverseMap", () => {
    it("should correctly reverse map an IOrder to CSV data", () => {
      mockItemMapper.reverseMap.mockReturnValue(["item-name", "item-cat"]);

      const csvData = mapper.reverseMap(fakeOrder);

      expect(csvData).toEqual([
        "order123",
        "item-name",
        "item-cat",
        "99.5",
        "3"
      ]);

      expect(mockItemMapper.reverseMap).toHaveBeenCalledWith(fakeItem);
    });
  });
});
