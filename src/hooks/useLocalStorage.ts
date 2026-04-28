import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setStoredValue(JSON.parse(item) as T);
      }
    } catch {
      setStoredValue(initialValue);
    }
  }, [initialValue, key]);

  const setValue = (value: T | ((currentValue: T) => T)) => {
    try {
      const nextValue = value instanceof Function ? value(storedValue) : value;
      setStoredValue(nextValue);

      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(nextValue));
      }
    } catch {
      setStoredValue(initialValue);
    }
  };

  return [storedValue, setValue] as const;
}
