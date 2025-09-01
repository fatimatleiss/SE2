import logger from "./util/logger";
import { readCSVFile } from "./util/parsers/csvParser";
import { readJSONFile } from "./util/parsers/jsonParser";
import { readXMLFile } from "./util/parsers/xmlParser";

async function main(){
const data = await readCSVFile('src/data/cake orders.csv');
data.forEach((row)=>logger.info(row));
const xmlData = await readXMLFile('src/data/cake orders.xml');
xmlData.forEach((row:any)=>logger.info(row));
const jsonData = await readJSONFile('src/data/cake orders.json');
jsonData.forEach((row:any)=>logger.info(row));
}
main();
