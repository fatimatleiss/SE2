import { promises as fs } from 'fs';
import * as path from 'path';

jest.mock('csv-parse', () => {
  const actual = jest.requireActual('csv-parse');
  return {
    ...actual,
    parse: jest.fn(actual.parse),
  };
});

jest.mock('csv-stringify', () => {
  const actual = jest.requireActual('csv-stringify');
  return {
    ...actual,
    stringify: jest.fn(actual.stringify), 
  };
});

import { parse } from 'csv-parse';
import { stringify } from 'csv-stringify';
import { readCSVFile, writeCSVFile } from '../src/util/parsers/csvParser';

const tmpFile = './tmp.csv';

beforeEach(async () => {
  try {
    await fs.unlink(tmpFile);
  } catch {}
});

afterEach(async () => {
  jest.restoreAllMocks();
  try {
    await fs.unlink(tmpFile);
  } catch {}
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

    const withHeader = await readCSVFile(tmpFile, true);
    expect(withHeader).toEqual([['id', 'name']]);

    const withoutHeader = await readCSVFile(tmpFile, false);
    expect(withoutHeader).toEqual([]);
  });

  it('resolves [] when csv-parse gives no records', async () => {
    (parse as jest.Mock).mockImplementationOnce((_i, _o, cb) => cb(null, undefined));
    await fs.writeFile(tmpFile, 'id,name\n1,Ali', 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([]);
  });

  it('rejects when csv-stringify fails', async () => {
    (stringify as jest.Mock).mockImplementationOnce((_data, cb) =>
      cb(new Error('stringify fail')),
    );
    await expect(writeCSVFile(tmpFile, [['id', 'name']])).rejects.toThrow('stringify fail');
  });

  it('trims extra whitespace', async () => {
    const content = 'id , name\n 1 , Ali \n 2 , Bob ';
    await fs.writeFile(tmpFile, content, 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([
      ['id', 'name'],
      ['1', 'Ali'],
      ['2', 'Bob'],
    ]);
  });

  it('handles CSV with only empty lines', async () => {
    const content = '\n\n\n';
    await fs.writeFile(tmpFile, content, 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([]);
  });

  it('handles quoted values with commas', async () => {
    const content = 'id,name\n1,"Ali, Jr."\n2,Bob';
    await fs.writeFile(tmpFile, content, 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([
      ['id', 'name'],
      ['1', 'Ali, Jr.'],
      ['2', 'Bob'],
    ]);
  });

  it('handles quoted values with newlines', async () => {
    const content = 'id,notes\n1,"Line1\nLine2"\n2,Simple';
    await fs.writeFile(tmpFile, content, 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([
      ['id', 'notes'],
      ['1', 'Line1\nLine2'],
      ['2', 'Simple'],
    ]);
  });

  it('handles trailing commas', async () => {
    const content = 'id,name,\n1,Ali,\n2,Bob,';
    await fs.writeFile(tmpFile, content, 'utf-8');
    const result = await readCSVFile(tmpFile, true);
    expect(result).toEqual([
      ['id', 'name', ''],
      ['1', 'Ali', ''],
      ['2', 'Bob', ''],
    ]);
  });

  it('handles large CSV file simulation', async () => {
    const rows = Array.from({ length: 1000 }, (_, i) => [`${i}`, `Name${i}`]);
    const data = [['id', 'name'], ...rows];
    await writeCSVFile(tmpFile, data);
    const result = await readCSVFile(tmpFile, true);
    expect(result.length).toBe(1001);
    expect(result[1]).toEqual(['0', 'Name0']);
    expect(result[1000]).toEqual(['999', 'Name999']);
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
