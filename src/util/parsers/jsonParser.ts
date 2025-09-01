import { promises as fs } from 'fs';

/**
 * Reads a JSON file and returns its contents
 * @param filePath - Path to the JSON file
 * @returns Promise<T> – Parsed JSON object
 */
export async function readJSONFile<T = any>(filePath: string): Promise<T> {
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  } catch (error) {
    throw new Error(`Error reading JSON file: ${error}`);
  }
}

/**
 * Writes an object/array to a JSON file
 * @param filePath - Path where the JSON file should be written
 * @param data - Data to write (object or array)
 * @param pretty - Whether to pretty-print JSON (default: true)
 * @returns Promise<void>
 */
export async function writeJSONFile(
  filePath: string,
  data: any,
  pretty: boolean = true
): Promise<void> {
  try {
    const jsonString = pretty
      ? JSON.stringify(data, null, 2) // 2-space indentation
      : JSON.stringify(data);

    await fs.writeFile(filePath, jsonString, 'utf-8');
  } catch (error) {
    throw new Error(`Error writing JSON file: ${error}`);
  }
}
