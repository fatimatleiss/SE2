import logger from "./util/logger";
import { readCSVFile } from "./util/parsers/csvParser";
import { readJSONFile } from "./util/parsers/jsonParser";
import { readXMLFile } from "./util/parsers/xmlParser";
import { CakeBuilder } from "./model/builders/cake.builder";
import { ToyBuilder } from "./model/builders/Toy.builder";
import { BookBuilder } from "./model/builders/Book.builder";
import { CSVCakeMapper } from "./mappers/Cake.mapper";
import { CSVOrderMapper } from "./mappers/Order.mapper";

export async function main() {
    try {
        const csvData = await readCSVFile('src/data/cake orders.csv');
        csvData.forEach(row => logger.info(row));

    //     const xmlData = await readXMLFile("src/data/toy orders.xml");
    //     xmlData.forEach((row) => {
    //         logger.info(JSON.stringify(row, null, 2));
    //     });

    //     const jsonDataRaw = await readJSONFile('src/data/book orders.json');
    //     const jsonData = Array.isArray(jsonDataRaw) ? jsonDataRaw : [];
    //     jsonData.forEach(row => logger.info(JSON.stringify(row, null, 2)));

    } catch (error) {
        logger.error("Error processing files:", error);
    }

    const data = await readCSVFile('src/data/cake orders.csv');
    const cakeMapper = new CSVCakeMapper();
    const orderMapper = new CSVOrderMapper(cakeMapper);
    const orders = data.map(orderMapper.map.bind(orderMapper));
    logger.info("List of orders :\n %o", orders);

    // const toyBuilder = new ToyBuilder();
    // toyBuilder
    //     .setType("Building Blocks")
    //     .setAgeGroup("3-5 years")
    //     .setBrand("LEGO")
    //     .setMaterial("Plastic")
    //     .setBatteryRequired("No")
    //     .setEducational("Yes");
    // const toy = toyBuilder.build();
    // console.log(toy);
 
    // const bookBuilder = new BookBuilder();
    // bookBuilder
    //     .setBookTitle("Harry Potter and the Philosopher's Stone")
    //     .setAuthor("J.K. Rowling")
    //     .setGenre("Fantasy")
    //     .setFormat("Hardcover")
    //     .setLanguage("English")
    //     .setPublisher("Bloomsbury")
    //     .setSpecialEdition("First Edition")
    //     .setPackaging("Box");
    // const book = bookBuilder.build();
    // console.log(book);
}

main();
