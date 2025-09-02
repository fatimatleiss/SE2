import { promises as fs } from 'fs';
import { readXMLFile, writeXMLFile } from '../src/util/parsers/xmlParser';

const tmpFile = './tmp.xml';

afterEach(async () => {
  try { await fs.unlink(tmpFile); } catch {}
});

describe('XML Parser - Full Coverage', () => {

  it('reads and writes XML correctly', async () => {
    const data = [
      { id: '1', name: 'Ali' },
      { id: '2', name: 'Bob' }
    ];
    await writeXMLFile(tmpFile, { data: { row: data } });
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data); // now directly the array
  });

  it('writes XML without pretty printing when pretty=false', async () => {
    const data = [{ id: '1', name: 'Ali' }];
    await writeXMLFile(tmpFile, { data: { row: data } }, false);
    const content = await fs.readFile(tmpFile, 'utf-8');
    expect(content).toContain('<row><id>1</id><name>Ali</name></row>');
  });

  it('throws on empty XML file', async () => {
    await fs.writeFile(tmpFile, '', 'utf-8');
    await expect(readXMLFile(tmpFile)).rejects.toThrow(/XML file is empty/);
  });

  it('throws on malformed XML', async () => {
    await fs.writeFile(tmpFile, '<data><row><id>1</id>', 'utf-8'); // missing closing tags
    await expect(readXMLFile(tmpFile)).rejects.toThrow(/Error reading XML file/);
  });

  it('throws when reading non-existent file', async () => {
    await expect(readXMLFile('notfound.xml')).rejects.toThrow(/Error reading XML file/);
  });

  it('throws when write fails', async () => {
    await expect(writeXMLFile('/', { data: { row: [] } })).rejects.toThrow(/Error writing XML file/);
  });

  it('handles single <row> as array', async () => {
    const data = [{ id: '1', name: 'Ali' }];
    await writeXMLFile(tmpFile, { data: { row: data[0] } }); // single object
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data); // still returns array
  });

});
