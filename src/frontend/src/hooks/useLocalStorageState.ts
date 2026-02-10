import { useState, useEffect } from 'react';

const STORAGE_VERSION = '1.0';

export function useLocalStorageState<T>(
  key: string,
  defaultValue: T
): [T, (value: T) => void, () => void] {
  const [state, setState] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsed = JSON.parse(item);
        // Check version if needed
        if (parsed.version === STORAGE_VERSION) {
          return parsed.data;
        }
      }
    } catch (error) {
      console.warn(`Error loading ${key} from localStorage:`, error);
    }
    return defaultValue;
  });

  useEffect(() => {
    try {
      const toStore = {
        version: STORAGE_VERSION,
        data: state,
      };
      window.localStorage.setItem(key, JSON.stringify(toStore));
    } catch (error) {
      console.warn(`Error saving ${key} to localStorage:`, error);
    }
  }, [key, state]);

  const reset = () => {
    setState(defaultValue);
  };

  return [state, setState, reset];
}
