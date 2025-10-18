import { readCSVFile } from "./util/parsers/csvParser";
import { CSVCakeMapper } from "./mappers/Cake.mapper";
import { OrderMapper } from "./mappers/Order.mapper";
import { CakeValidator } from "./validators/CakeValidator";
import { BookValidator } from "./validators/BookValidator";
import { JSONBookMapper } from "./mappers/Book.mapper";
import { XMLToyMapper } from "./mappers/Toy.mapper";
import { ToyValidator } from "./validators/ToyValidator";
import { readJSONFile } from "./util/parsers/jsonParser";
import { readXMLFile } from "./util/parsers/xmlParser";

export async function main() {
  try {
    const xmldata: Record<string, unknown>[] = await readXMLFile('src/data/toy orders.xml');
    console.log("Raw XML data:", JSON.stringify(xmldata, null, 2));
    const toyMapper = new XMLToyMapper(new ToyValidator());
    const toyOrderMapper = new OrderMapper(toyMapper);

    const orders = xmldata.map((item, i) => {
      try {
        return toyOrderMapper.map(item);
      } catch (err: unknown) {
        console.error(`Failed to map item at index ${i}: ${(err as Error).message}`);
        return null;
      }
    }).filter(Boolean);

    console.log("List of orders:", orders);
  } catch (err: unknown) {
    console.error("Error reading XML or mapping orders:", (err as Error).message);
  }

  try {
    const bookDataRaw: unknown = await readJSONFile('src/data/book orders.json');
    const bookData: Record<string, unknown>[] = Array.isArray(bookDataRaw) ? bookDataRaw : [];
    console.log("Raw JSON data:", JSON.stringify(bookData, null, 2));
    const bookMapper = new JSONBookMapper(new BookValidator());
    const bookOrderMapper = new OrderMapper(bookMapper);
    const orders = bookData.map((item, i) => {
      try {
        return bookOrderMapper.map(item);
      } catch (err: unknown) {
        console.error(`Failed to map item at index ${i}: ${(err as Error).message}`);
        return null;
      }
    }).filter(Boolean);
    console.log("List of book orders:", orders);
    bookData.forEach((item, i) => {
      console.log(`Book order at index ${i}:`, JSON.stringify(item, null, 2));
    });
  } catch (err: unknown) {
    console.error("Error reading JSON or mapping book orders:", (err as Error).message);
  }
  
  try {
    const csvdata: string[][] = await readCSVFile('src/data/cake orders.csv');
    console.log("Raw CSV data:", JSON.stringify(csvdata, null, 2));

    const cakeMapper = new CSVCakeMapper(new CakeValidator());
    const cakeOrderMapper = new OrderMapper(cakeMapper);

    const orders = csvdata.map((row, i) => {
      try {
        return cakeOrderMapper.map(row);
      } catch (err: unknown) {
        console.error(`Failed to map row ${i}: ${(err as Error).message}`);
        return null;
      }
    }).filter(Boolean);

    console.log("List of cake orders:", orders);
  } catch (err: unknown) {
    console.error("Error reading CSV or mapping cake orders:", (err as Error).message);
  }

}

main();
