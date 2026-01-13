import { useSyncExternalStore } from 'react';

interface Store<T> {
  name: string;
  get(): T;
  subscribe(listener: Listener): () => void;
  set(value: T): void;
}

type Listener = <T>(newValue: Store<T>, oldValue: Store<T>) => void;

let listeners: Array<Listener> = [];
const storeValues: Record<string, any> = {};
const stores: Record<string, Store<any>> = {};

function _emitStoreChanges<T>(newValue: Store<T>, oldValue: Store<T>) {
  for (const listener of listeners) {
    listener(newValue, oldValue);
  }
}

function _createInternalStore<T>(name: string, value: T): Store<T> | null {
  if (name in stores) {
    return null;
  }
  storeValues[name] = value;
  stores[name] = {
    name,
    get() {
      return storeValues[name]
    },
    set(value) {
      const oldValue = structuredClone(storeValues[name]);
      storeValues[name] = value;
      _emitStoreChanges(storeValues[name], oldValue);
    },
    subscribe(listener: Listener) {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    },
  };
  return stores[name];
}

export function createStore<T>(name: string, initialValue: T): Store<T> {
  const newStore = _createInternalStore<T>(name, initialValue);
  if (!newStore) {
    console.error(`Store ${name} already exists!`);
    return stores[name];
  }
  return newStore;
}

export function getStore<T>(name: string): Store<T> {
  if (!(name in stores)) {
    throw new Error(`Store '${name}' does not exists!`);
  }
  return stores[name];
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get);
}
