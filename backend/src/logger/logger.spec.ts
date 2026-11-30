import { JsonLogger } from './json.logger';
import { TskvLogger } from './tskv.logger';

describe('Logger formats', () => {
  const timestamp = '2026-01-01T12:00:00.000Z';

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(timestamp));
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('writes a JSON record with a structured message and context', () => {
    const output = jest.spyOn(console, 'log').mockImplementation(() => {});

    new JsonLogger().log({ total: 6 }, 'FilmsService');

    expect(output).toHaveBeenCalledTimes(1);
    expect(JSON.parse(output.mock.calls[0][0])).toEqual({
      timestamp,
      level: 'log',
      message: { total: 6 },
      details: ['FilmsService'],
    });
  });

  it('preserves the error message and stack in JSON', () => {
    const output = jest.spyOn(console, 'error').mockImplementation(() => {});
    const error = new Error('Database unavailable');

    new JsonLogger().error(error);

    expect(JSON.parse(output.mock.calls[0][0])).toEqual({
      timestamp,
      level: 'error',
      message: {
        name: 'Error',
        message: 'Database unavailable',
        stack: error.stack,
      },
      details: [],
    });
  });

  it('separates TSKV fields with tabs', () => {
    const output = jest.spyOn(console, 'log').mockImplementation(() => {});

    new TskvLogger().log('Catalog loaded', 'FilmsService');

    expect(output).toHaveBeenCalledTimes(1);
    expect(output.mock.calls[0][0].split('\t')).toEqual([
      `timestamp=${timestamp}`,
      'level=log',
      'message=Catalog loaded',
      "details=[ 'FilmsService' ]",
    ]);
  });

  it('escapes tabs, line breaks, and backslashes inside TSKV values', () => {
    const output = jest.spyOn(console, 'warn').mockImplementation(() => {});

    new TskvLogger().warn('a\tb\nc\rd\\e');

    expect(output).toHaveBeenCalledWith(
      `timestamp=${timestamp}\tlevel=warn\tmessage=a\\tb\\nc\\rd\\\\e`,
    );
  });
});
