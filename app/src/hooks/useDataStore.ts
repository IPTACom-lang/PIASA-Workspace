import { useState, useEffect, useCallback } from "react";
import { getStore, setStore, type StoreKey, seedDataIfNeeded } from "@/lib/localData";

export function useDataStore<T>(key: StoreKey): [T, (value: T | ((prev: T) => T)) => void] {
  const [data, setData] = useState<T>(() => getStore<T>(key));

  useEffect(() => {
    seedDataIfNeeded();
    const handler = (e: StorageEvent) => {
      if (e.key?.includes(key)) {
        setData(getStore<T>(key));
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key]);

  const update = useCallback((value: T | ((prev: T) => T)) => {
    setData(prev => {
      const next = typeof value === "function" ? (value as (prev: T) => T)(prev) : value;
      setStore(key, next);
      return next;
    });
  }, [key]);

  return [data, update];
}

export function useForceUpdate() {
  const [, setTick] = useState(0);
  return useCallback(() => setTick(t => t + 1), []);
}
