import { promises as fs } from 'fs';
import { parseStringPromise, Builder } from 'xml2js';

/**
 * Reads an XML file and returns its contents as a JS object
 * @param filePath - Path to the XML file
 * @returns Promise<any> – Parsed XML object
 */
export async function readXMLFile<T = any>(filePath: string): Promise<T[]> {
  try {
    const fileContent = await fs.readFile(filePath, "utf-8");
    if (!fileContent.trim()) {
      throw new Error("XML file is empty");
    }
    const result = await parseStringPromise(fileContent, {
      explicitArray: false,
      mergeAttrs: true,
    });

    const rows = result?.data?.row;
    if (!rows) {
      throw new Error("No <row> elements found in XML");
    }

    return Array.isArray(rows) ? rows : [rows]; // always array
  } catch (error) {
    throw new Error(`Error reading XML file: ${error}`);
  }
}


/**
 * Writes a JS object/array to an XML file
 * @param filePath - Path where the XML file should be written
 * @param data - Data to convert into XML
 * @param pretty - Whether to pretty-print XML (default: true)
 * @returns Promise<void>
 */
export async function writeXMLFile(
    filePath: string,
    data: any,
    pretty: boolean = true
): Promise<void> {
    try {
        const builder = new Builder({
            renderOpts: { pretty, indent: '  ', newline: '\n' }
        });
        const xmlString = builder.buildObject(data);
        await fs.writeFile(filePath, xmlString, 'utf-8');
    } catch (error) {
        throw new Error(`Error writing XML file: ${error}`);
    }
}
