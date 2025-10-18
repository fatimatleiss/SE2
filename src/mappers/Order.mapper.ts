import { OrderBuilder } from "../model/builders/order.builder";
import { IOrder } from "../model/IOrder.model";
import { IMapper } from "./IMapper";
import { IItem } from "../model/IItem";

export class OrderMapper<T> implements IMapper<T, IOrder> {
  constructor(private itemMapper: IMapper<T, IItem>) {}

  map(data: T): IOrder {
    let id: string;
    let price: number;
    let quantity: number;

    if (Array.isArray(data)) {
      id = data[0];
      price = parseFloat(data[data.length - 2]);
      quantity = parseInt(data[data.length - 1]);
    } else if (typeof data === "object" && data !== null) {
      const obj = data as Record<string, unknown>;//Casts data to a generic key-value object with string keys and unknown values to safely access its properties.
      id = String(obj.OrderID);
      price = parseFloat(String(obj.Price));
      quantity = parseInt(String(obj.Quantity));
    } else {
      throw new Error("Unsupported data format for OrderMapper");
    }

    const item = this.itemMapper.map(data);

    return OrderBuilder.newBuilder()
      .setId(id)
      .setPrice(price)
      .setQuantity(quantity)
      .setItem(item)
      .build();
  }

  reverseMap(order: IOrder): T {
    const itemData = this.itemMapper.reverseMap(order.getItems());

    if (Array.isArray(itemData)) {
      return [
        order.getId(),
        ...itemData,
        order.getPrice().toString(),
        order.getQuantity().toString(),
      ] as unknown as T;
    } else {
      return {
        id: order.getId(),
        ...itemData,
        price: order.getPrice(),
        quantity: order.getQuantity(),
      } as unknown as T;
    }
  }
}
