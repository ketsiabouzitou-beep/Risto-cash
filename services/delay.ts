export const delay = (ms: number): Promise<void> => {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
};

export const simulateNetworkRequest = async <T>(
  data: T,
  delayMs: number = 300,
  shouldFail: boolean = false
): Promise<T> => {
  await delay(delayMs);
  if (shouldFail) {
    throw new Error('Simulated network error');
  }
  return data;
};
