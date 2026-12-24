"use client";

import { useSyncExternalStore } from "react";

/** A small localStorage-backed store that is safe for server rendering and syncs across tabs. */
export function createPersistentStore<T>(key: string, parse: (value: unknown) => T, empty: T) {
  let value = empty;
  let raw: string | null = null;
  let memoryOnly = false;
  const listeners = new Set<() => void>();

  function read(): T {
    if (memoryOnly) return value;
    let next: string | null = null;
    try {
      next = localStorage.getItem(key);
    } catch {
      return value;
    }
    if (next !== raw) {
      raw = next;
      try {
        value = next ? parse(JSON.parse(next)) : empty;
      } catch {
        value = empty;
      }
    }
    return value;
  }

  function update(change: (current: T) => T) {
    value = change(read());
    raw = JSON.stringify(value);
    try {
      localStorage.setItem(key, raw);
    } catch {
      memoryOnly = true; // storage blocked or full: keep working for this visit
    }
    listeners.forEach((l) => l());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  }

  const useValue = () => useSyncExternalStore(subscribe, read, () => empty);
  return { useValue, update };
}
