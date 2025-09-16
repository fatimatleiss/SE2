import { IItem } from "../IItem";
import { Order } from "../Order.model";

export class OrderBuilder {
    private items!: IItem;
    private price!: number;
    private quantity!: number;
    private id!: string;

    public static newBuilder(): OrderBuilder {
        return new OrderBuilder();
    }
    setItem(items: IItem): OrderBuilder {
        this.items = items;
        return this;
    }

    setPrice(price: number): OrderBuilder {
        this.price = price;
        return this;
    }

    setQuantity(quantity: number): OrderBuilder {
        this.quantity = quantity;
        return this;
    }

    setId(id: string): OrderBuilder {
        this.id = id;
        return this;
    }

    build(): Order {
        if (
            !this.items ||
            !this.price ||
            !this.quantity ||
            !this.id
        ) {
            throw new Error("Missing required properties to build Order");
        }
        return new Order(this.items, this.price, this.quantity, this.id);
    }
}
