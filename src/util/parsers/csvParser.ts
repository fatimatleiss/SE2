import { promises as fs } from 'fs';
import { parse as csvParse } from 'csv-parse';
import { stringify as csvStringify } from 'csv-stringify';

/**
 * Reads a CSV file and returns its contents as a 2D array of strings
 * @param filePath - Path to the CSV file
 * @returns Promise<string[][]> – 2D array of strings
 */
export async function readCSVFile(filePath: string, includeHeader: boolean = false): Promise<string[][]> {
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return new Promise((resolve, reject) => {
      csvParse(
        fileContent,
        {
          trim: true,
          skip_empty_lines: true,
        },
        (err, records: string[][]) => {
          if (err) return reject(err); 
          if (!records) return resolve([]); // safety check for empty/malformed
          if (!includeHeader) records.shift();
          resolve(records);
        }
      );
    });

  } catch (error) {
    throw new Error(`Error reading CSV file: ${error}`);
  }
}

/**
 * Writes a 2D array of strings to a CSV file
 * @param filePath - Path where the CSV file should be written
 * @param data - 2D array of strings to write
 * @returns Promise<void>
 */
export async function writeCSVFile(
  filePath: string,
  data: string[][]
): Promise<void> {
  return new Promise((resolve, reject) => {
    csvStringify(data, (err, output) => {
      if (err) return reject(err);
      fs.writeFile(filePath, output, 'utf-8')
        .then(() => resolve())
        .catch((error) => reject(error));
    });
  });
}
