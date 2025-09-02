import logger from "./util/logger";
import { readCSVFile } from "./util/parsers/csvParser";
import { readJSONFile } from "./util/parsers/jsonParser";
import { readXMLFile } from "./util/parsers/xmlParser";


export async function main() {
    try {
        const csvData = await readCSVFile('src/data/cake orders.csv');
        csvData.forEach(row => logger.info(row));

        const xmlData = await readXMLFile("src/data/toy orders.xml");
        xmlData.forEach((row) => {
            logger.info(JSON.stringify(row, null, 2));
        });

        const jsonDataRaw = await readJSONFile('src/data/book orders.json');
        const jsonData = Array.isArray(jsonDataRaw) ? jsonDataRaw : [];
        jsonData.forEach(row => logger.info(JSON.stringify(row, null, 2)));

    } catch (error) {
        logger.error("Error processing files:", error);
    }
}

main();
