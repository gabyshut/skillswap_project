/** Utility to simulate network delay */
export const delay = <T>(result: T, delay = 300): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(result), delay));
