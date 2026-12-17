import { getRecords, isTimeout } from './index';

const signal = (): AbortSignal => new AbortController().signal;

function hang(): void {
  jest.spyOn(globalThis, 'fetch').mockImplementation(
    (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('Aborted')));
      }),
  );
}

afterEach(() => jest.useRealTimers());

describe('getRecords', () => {
  it('returns the records of the response', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"records":[1,2]}'));

    await expect(getRecords('x', signal())).resolves.toEqual([1, 2]);
  });

  it('throws on an HTTP error, which is not a timeout', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 503 }));
    const error = await getRecords('x', signal()).catch((caught: unknown) => caught);

    expect(error).toEqual(new Error('PBDB request failed with HTTP 503'));
    expect(isTimeout(error)).toBe(false);
  });

  it('throws on a response without records', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}'));

    await expect(getRecords('x', signal())).rejects.toThrow('PBDB response without records');
  });

  it('gives up after 10 s with a timeout error', async () => {
    jest.useFakeTimers();
    hang();
    const error = getRecords('x', signal()).catch((caught: unknown) => caught);

    jest.advanceTimersByTime(10_000);

    expect(isTimeout(await error)).toBe(true);
  });

  it('stops when the caller aborts, which is not a timeout', async () => {
    hang();
    const controller = new AbortController();
    const error = getRecords('x', controller.signal).catch((caught: unknown) => caught);

    controller.abort();

    expect(isTimeout(await error)).toBe(false);
  });
});
