import { promises as fs } from 'fs';
import { readXMLFile, writeXMLFile } from '../src/util/parsers/xmlParser';

const tmpFile = './tmp.xml';

afterEach(async () => {
  try { await fs.unlink(tmpFile); } catch {}
});

describe('XML Parser - Full Coverage', () => {

  it('reads and writes XML correctly', async () => {
    const data = { orders: { order: [{ id: '1' }, { id: '2' }] } };
    await writeXMLFile(tmpFile, data);
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data);
  });

  it('writes XML without pretty printing when pretty=false', async () => {
    const data = { orders: { order: [{ id: '1' }] } };
    await writeXMLFile(tmpFile, data, false);
    const content = await fs.readFile(tmpFile, 'utf-8');
    expect(content).toContain('<orders><order><id>1</id></order></orders>');
  });

  it('throws on empty XML file', async () => {
    await fs.writeFile(tmpFile, '', 'utf-8');
    await expect(readXMLFile(tmpFile)).rejects.toThrow(/XML file is empty/);
  });

  it('throws on malformed XML', async () => {
    await fs.writeFile(tmpFile, '<orders><order><id>1</id>', 'utf-8'); // missing closing tags
    await expect(readXMLFile(tmpFile)).rejects.toThrow(/Error reading XML file/);
  });

  it('throws when reading non-existent file', async () => {
    await expect(readXMLFile('notfound.xml')).rejects.toThrow(/Error reading XML file/);
  });

  it('throws when write fails', async () => {
    // Simulate write failure by writing to a directory instead of file
    await expect(writeXMLFile('/', { order: [] })).rejects.toThrow(/Error writing XML file/);
  });

  it('handles nested arrays correctly', async () => {
    const data = { orders: { order: [{ id: '1' }, { id: '2' }] } };
    await writeXMLFile(tmpFile, data);
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data); // xml2js returns strings by default
  });

  it('skips empty lines when reading XML (simulated)', async () => {
    const contentWithEmptyLines = `
      <orders>

        <order><id>1</id></order>

        <order><id>2</id></order>

      </orders>
    `;
    const data = { orders: { order: [{ id: '1' }, { id: '2' }] } };
    await fs.writeFile(tmpFile, contentWithEmptyLines, 'utf-8');
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data);
  });

});
