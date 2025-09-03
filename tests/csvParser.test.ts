import { readCSVFile, writeCSVFile } from '../src/util/parsers/csvParser';
import { promises as fs } from 'fs';
import * as path from 'path';

const tmpFile = './tmp.csv';
beforeEach(async () => {
    try { await fs.unlink(tmpFile); } catch { }
});
afterEach(async () => {
    jest.restoreAllMocks();
    try { await fs.unlink(tmpFile); } catch { }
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
    it('resolves [] when csv-parse gives no records', async () => {
        jest.resetModules();

        jest.doMock('csv-parse', () => ({
            parse: (_input: any, _opts: any, cb: any) => cb(null, undefined),
        }));

        const { readCSVFile } = require('../src/util/parsers/csvParser');

        await fs.writeFile(tmpFile, 'id,name\n1,Ali', 'utf-8');

        const result = await readCSVFile(tmpFile, true);
        expect(result).toEqual([]);
    });


    it('rejects when csv-stringify fails', async () => {
        jest.resetModules();
        jest.doMock('csv-stringify', () => ({
            stringify: (_data: any, cb: any) => cb(new Error('stringify fail'))
        }));
        const { writeCSVFile } = require('../src/util/parsers/csvParser');
        await expect(writeCSVFile(tmpFile, [['id', 'name']]))
            .rejects.toThrow('stringify fail');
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
