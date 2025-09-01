import { readJSONFile, writeJSONFile } from '../src/util/parsers/jsonParser';
import { promises as fs } from 'fs';
import * as path from 'path';

const tmpFile = './tmp.json';

afterEach(async () => {
  jest.restoreAllMocks(); 
  try { await fs.unlink(tmpFile); } catch {}
});

describe('JSON Parser - Full Coverage', () => {
  it('reads and writes JSON correctly', async () => {
    const data = { orders: [{ id: 1, name: 'Ali' }] };
    await writeJSONFile(tmpFile, data);
    const result = await readJSONFile(tmpFile);
    expect(result).toEqual(data);
  });

  it('writes JSON without pretty printing when pretty=false', async () => {
    const data = { orders: [{ id: 1, name: 'Ali' }] };
    await writeJSONFile(tmpFile, data, false);
    const content = await fs.readFile(tmpFile, 'utf-8');
    expect(content).toBe(JSON.stringify(data)); 
  });

  it('throws on empty JSON file', async () => {
    await fs.writeFile(tmpFile, '', 'utf-8');
    await expect(readJSONFile(tmpFile)).rejects.toThrow(/Error reading JSON file/);
  });

  it('throws on malformed JSON', async () => {
    await fs.writeFile(tmpFile, '{"id":1,}', 'utf-8'); // trailing comma
    await expect(readJSONFile(tmpFile)).rejects.toThrow(/Error reading JSON file/);
  });

  it('throws when reading non-existent file', async () => {
    const nonExistent = path.join(__dirname, 'doesnotexist.json');
    await expect(readJSONFile(nonExistent)).rejects.toThrow(/Error reading JSON file/);
  });

  it('throws when write fails', async () => {
    jest.spyOn(fs, 'writeFile').mockRejectedValue(new Error('write fail'));
    const data = { orders: [{ id: 1, name: 'Ali' }] };
    await expect(writeJSONFile(tmpFile, data)).rejects.toThrow('write fail');
  });

  it('handles arrays correctly', async () => {
    const data = [{ id: 1, name: 'Ali' }, { id: 2, name: 'Bob' }];
    await writeJSONFile(tmpFile, data);
    const result = await readJSONFile(tmpFile);
    expect(result).toEqual(data);
  });
});
