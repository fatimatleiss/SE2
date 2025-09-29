import { OrderBuilder } from "../src/model/builders/order.builder";
import { Order } from "../src/model/Order.model";
import { IItem, ItemCategory } from "../src/model/IItem";

describe("OrderBuilder", () => {
    const mockItem: IItem = {
        getCategory: () => ItemCategory.CAKE
    };

    it("should build an Order when all properties are set", () => {
        const order: Order = OrderBuilder.newBuilder()
            .setItem(mockItem)
            .setPrice(100)
            .setQuantity(2)
            .setId("order123")
            .build();

        expect(order).toBeInstanceOf(Order);
        expect(order.getItems().getCategory()).toBe(ItemCategory.CAKE);
        expect(order.getPrice()).toBe(100);
        expect(order.getQuantity()).toBe(2);
        expect(order.getId()).toBe("order123");
    });

    it("should throw an error if items are missing", () => {
        expect(() =>
            OrderBuilder.newBuilder()
                .setPrice(100)
                .setQuantity(2)
                .setId("order123")
                .build()
        ).toThrow("Missing required properties to build Order");
    });

    it("should throw an error if price is missing", () => {
        expect(() =>
            OrderBuilder.newBuilder()
                .setItem(mockItem)
                .setQuantity(2)
                .setId("order123")
                .build()
        ).toThrow("Missing required properties to build Order");
    });

    it("should throw an error if quantity is missing", () => {
        expect(() =>
            OrderBuilder.newBuilder()
                .setItem(mockItem)
                .setPrice(100)
                .setId("order123")
                .build()
        ).toThrow("Missing required properties to build Order");
    });

    it("should throw an error if id is missing", () => {
        expect(() =>
            OrderBuilder.newBuilder()
                .setItem(mockItem)
                .setPrice(100)
                .setQuantity(2)
                .build()
        ).toThrow("Missing required properties to build Order");
    });

    it("should throw when price = 0 because of falsy check", () => {
        expect(() =>
            OrderBuilder.newBuilder()
                .setItem(mockItem)
                .setPrice(0)
                .setQuantity(1)
                .setId("orderZeroPrice")
                .build()
        ).toThrow("Missing required properties to build Order");
    });

    it("should throw when quantity = 0 because of falsy check", () => {
        expect(() =>
            OrderBuilder.newBuilder()
                .setItem(mockItem)
                .setPrice(50)
                .setQuantity(0)
                .setId("orderZeroQty")
                .build()
        ).toThrow("Missing required properties to build Order");
    });
});
