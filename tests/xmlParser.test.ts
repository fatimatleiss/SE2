import { promises as fs } from 'fs';
import { readXMLFile, writeXMLFile } from '../src/util/parsers/xmlParser';
import { parseStringPromise } from 'xml2js';

jest.mock('xml2js', () => ({
  parseStringPromise: jest.fn(),
  Builder: jest.requireActual('xml2js').Builder,
}));

const tmpFile = './tmp.xml';

afterEach(async () => {
  jest.restoreAllMocks();
  try {
    await fs.unlink(tmpFile);
  } catch {}
});

describe('XML Parser - Full Coverage', () => {
  it('reads and writes XML correctly', async () => {
    (parseStringPromise as jest.Mock).mockResolvedValueOnce({
      data: { row: [{ id: '1', name: 'Ali' }, { id: '2', name: 'Bob' }] },
    });

    const data = [
      { id: '1', name: 'Ali' },
      { id: '2', name: 'Bob' },
    ];
    await writeXMLFile(tmpFile, { data: { row: data } });
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data);
  });

  it('writes XML without pretty printing when pretty=false', async () => {
    const data = [{ id: '1', name: 'Ali' }];
    await writeXMLFile(tmpFile, { data: { row: data } }, false);
    const content = await fs.readFile(tmpFile, 'utf-8');
    expect(content).toContain('<row><id>1</id><name>Ali</name></row>');
  });

  it('throws an error if <row> elements are missing', async () => {
    (parseStringPromise as jest.Mock).mockResolvedValueOnce({
      data: { notrow: 'something' },
    });
    jest.spyOn(fs, 'readFile').mockResolvedValue('<data><notrow>something</notrow></data>');
    await expect(readXMLFile('fakepath.xml')).rejects.toThrow(
      'No <row> elements found in XML'
    );
  });

  it('throws an error if <data> is empty', async () => {
    (parseStringPromise as jest.Mock).mockResolvedValueOnce({ data: {} });
    jest.spyOn(fs, 'readFile').mockResolvedValue('<data></data>');
    await expect(readXMLFile('emptydata.xml')).rejects.toThrow(
      'No <row> elements found in XML'
    );
  });

  it('throws on empty XML file', async () => {
    await fs.writeFile(tmpFile, '', 'utf-8');
    await expect(readXMLFile(tmpFile)).rejects.toThrow(/XML file is empty/);
  });

  it('throws on malformed XML (parseStringPromise throws)', async () => {
    jest.spyOn(fs, 'readFile').mockResolvedValue('<data><row>');
    (parseStringPromise as jest.Mock).mockRejectedValueOnce(
      new Error('Malformed XML')
    );
    await expect(readXMLFile(tmpFile)).rejects.toThrow(/Error reading XML file/);
  });

  it('throws when reading non-existent file', async () => {
    jest.spyOn(fs, 'readFile').mockRejectedValue(new Error('File not found'));
    await expect(readXMLFile('notfound.xml')).rejects.toThrow(/Error reading XML file/);
  });

  it('throws when write fails', async () => {
    jest.spyOn(fs, 'writeFile').mockImplementation(() => {
      throw new Error('write failed');
    });
    await expect(
      writeXMLFile(tmpFile, { data: { row: [] } })
    ).rejects.toThrow(/Error writing XML file/);
  });

  it('handles single <row> as array', async () => {
    (parseStringPromise as jest.Mock).mockResolvedValueOnce({
      data: { row: { id: '1', name: 'Ali' } },
    });
    const data = [{ id: '1', name: 'Ali' }];
    await writeXMLFile(tmpFile, { data: { row: data[0] } });
    const result = await readXMLFile(tmpFile);
    expect(result).toEqual(data);
  });
    it('handles non-Error rejection gracefully (string rejection)', async () => {
    jest.spyOn(fs, 'readFile').mockRejectedValue('weird string error');
    await expect(readXMLFile('bad.xml')).rejects.toThrow(
      /Error reading XML file: weird string error/
    );
  });
});
