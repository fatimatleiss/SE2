import logger from '../src/util/logger';
import * as csvParser from '../src/util/parsers/csvParser';
import * as jsonParser from '../src/util/parsers/jsonParser';
import * as xmlParser from '../src/util/parsers/xmlParser';
import { main } from '../src/index';

jest.mock('../src/util/logger', () => ({
  info: jest.fn(),
  error: jest.fn(),
}));

jest.mock('../src/util/parsers/csvParser');
jest.mock('../src/util/parsers/jsonParser');
jest.mock('../src/util/parsers/xmlParser');

describe('index.ts main function', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (csvParser.readCSVFile as jest.Mock).mockResolvedValue([
      { id: 1, cake: 'Chocolate' },
    ]);

    // Mock returns array directly now
    (xmlParser.readXMLFile as jest.Mock).mockResolvedValue([
      { id: 2, toy: 'Teddy' },
    ]);

    (jsonParser.readJSONFile as jest.Mock).mockResolvedValue([
      { id: 3, book: 'Edge of Eternity' },
    ]);
  });

  it('calls all parsers and logs the data correctly', async () => {
    await main();

    expect(logger.info).toHaveBeenCalledWith({ id: 1, cake: 'Chocolate' });
    expect(logger.info).toHaveBeenCalledWith(JSON.stringify({ id: 2, toy: 'Teddy' }, null, 2));
    expect(logger.info).toHaveBeenCalledWith(JSON.stringify({ id: 3, book: 'Edge of Eternity' }, null, 2));
  });

  it('handles empty parser results gracefully', async () => {
    (csvParser.readCSVFile as jest.Mock).mockResolvedValue([]);
    (xmlParser.readXMLFile as jest.Mock).mockResolvedValue([]);
    (jsonParser.readJSONFile as jest.Mock).mockResolvedValue([]);

    await main();

    expect(logger.info).not.toHaveBeenCalled();
  });
});
