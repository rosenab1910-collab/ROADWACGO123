export function createCacheKey(namespace: string, key: string) {
  return `roadwatch-${namespace}:${key}`;
}

export function isOfflineError(error: unknown) {
  if (error instanceof Error) {
    return /offline|network/i.test(error.message);
  }

  return false;
}

export function queueSyncPayload<T>(queue: T[], payload: T) {
  return [...queue, payload];
}

export function removeFromQueue<T>(queue: T[], predicate: (item: T) => boolean) {
  return queue.filter((item) => !predicate(item));
}
