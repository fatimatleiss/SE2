import { OrderBuilder } from "../model/builders/order.builder";
import { IOrder } from "../model/IOrder.model";
import { IMapper } from "./IMapper";
import { IItem } from "../model/IItem";
export class CSVOrderMapper implements IMapper<string[], IOrder> {
    constructor(private itemMapper: IMapper<string[], IItem>) {

    }
    map(data: string[]): IOrder {
        const item = this.itemMapper.map(data);
        return OrderBuilder.newBuilder()
            .setId(data[0])
            .setPrice(parseFloat(data[data.length - 2]))
            .setQuantity(parseInt(data[data.length - 1]))
            .setItem(item)
            .build();
    }
}
