import { readCSVFile, writeCSVFile } from '../src/util/parsers/csvParser';
import { promises as fs } from 'fs';
import * as path from 'path';

const tmpFile = './tmp.csv';

afterEach(async () => {
  jest.restoreAllMocks(); 
  try { await fs.unlink(tmpFile); } catch {}
});

describe('CSV Parser - Full Coverage', () => {

    it('reads and writes CSV correctly', async () => {
    const data = [['id', 'name'], ['1', 'Ali']];
    await writeCSVFile(tmpFile, data);
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual(data);
  });

  it('removes header when includeHeader is false', async () => {
    const data = [['id', 'name'], ['1', 'Ali']];
    await writeCSVFile(tmpFile, data);
    const result = await readCSVFile(tmpFile, false);
    expect(result).toEqual([['1', 'Ali']]);
  });

  it('returns empty array for empty CSV file', async () => {
    await fs.writeFile(tmpFile, '', 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([]);
  });

  it('throws on malformed CSV', async () => {
    await fs.writeFile(tmpFile, 'id,name\n"1,"Ali"', 'utf-8');
    await expect(readCSVFile(tmpFile)).rejects.toThrow();
  });

  it('throws when reading non-existent file', async () => {
    const nonExistent = path.join(__dirname, 'doesnotexist.csv');
    await expect(readCSVFile(nonExistent)).rejects.toThrow();
  });

  it('throws when write fails', async () => {
    jest.spyOn(fs, 'writeFile').mockRejectedValue(new Error('write fail'));
    const data = [['id', 'name'], ['1', 'Ali']];
    await expect(writeCSVFile(tmpFile, data)).rejects.toThrow('write fail');
  });

  it('handles CSV with only header row', async () => {
    const data = [['id', 'name']];
    await writeCSVFile(tmpFile, data);
    const resultWithHeader = await readCSVFile(tmpFile, true);
    expect(resultWithHeader).toEqual([['id', 'name']]);

    const resultWithoutHeader = await readCSVFile(tmpFile, false);
    expect(resultWithoutHeader).toEqual([]); 
  });

 
  it('skips empty lines', async () => {
    const content = 'id,name\n1,Ali\n\n\n2,Bob\n';
    await fs.writeFile(tmpFile, content, 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([
      ['id', 'name'],
      ['1', 'Ali'],
      ['2', 'Bob'],
    ]);
  });
});
