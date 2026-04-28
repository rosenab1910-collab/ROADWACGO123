import { useCallback, useEffect, useState } from "react";

interface OfflineQueueItem {
  key: string;
  payload: unknown;
  createdAt: string;
}

interface UseOfflineResult {
  isOffline: boolean;
  cacheData: (key: string, data: unknown) => void;
  getCachedData: <T>(key: string) => T | null;
  queueComplaint: (complaint: unknown) => void;
  getQueuedComplaints: () => OfflineQueueItem[];
  clearQueue: () => void;
}

const cacheKeyPrefix = "roadwatch-cache:";
const complaintQueueKey = "roadwatch-offline-complaints";

const isBrowser = typeof window !== "undefined";

export function useOffline(): UseOfflineResult {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (!isBrowser) return;

    const updateStatus = () => setIsOffline(!navigator.onLine);

    updateStatus();
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  const cacheData = useCallback((key: string, data: unknown) => {
    if (!isBrowser) return;
    localStorage.setItem(`${cacheKeyPrefix}${key}`, JSON.stringify(data));
  }, []);

  const getCachedData = useCallback(<T,>(key: string) => {
    if (!isBrowser) return null;

    const raw = localStorage.getItem(`${cacheKeyPrefix}${key}`);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }, []);

  const queueComplaint = useCallback((complaint: unknown) => {
    if (!isBrowser) return;

    const existingQueue = getQueuedComplaints();
    const nextQueue: OfflineQueueItem[] = [
      ...existingQueue,
      {
        key: complaintQueueKey,
        payload: complaint,
        createdAt: new Date().toISOString(),
      },
    ];

    localStorage.setItem(complaintQueueKey, JSON.stringify(nextQueue));
  }, []);

  const getQueuedComplaints = useCallback(() => {
    if (!isBrowser) return [];

    const raw = localStorage.getItem(complaintQueueKey);
    if (!raw) return [];

    try {
      return JSON.parse(raw) as OfflineQueueItem[];
    } catch {
      return [];
    }
  }, []);

  const clearQueue = useCallback(() => {
    if (!isBrowser) return;
    localStorage.removeItem(complaintQueueKey);
  }, []);

  return {
    isOffline,
    cacheData,
    getCachedData,
    queueComplaint,
    getQueuedComplaints,
    clearQueue,
  };
}
