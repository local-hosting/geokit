export type Subscriber<T> = (value: T) => void;
export type Readable<T> = {
    subscribe: (subscriber: Subscriber<T>) => () => void;
    get: () => T;
};
export declare function createReadable<T>(getValue: () => T): Readable<T>;
export declare function notifySubscribers<T>(subscribers: Set<Subscriber<T>>, value: T): void;
export type Store<T> = {
    get: () => T;
    set: (value: T) => void;
    subscribe: (subscriber: Subscriber<T>) => () => void;
    clearSubscribers: () => void;
};
/** Mutable store with Svelte-compatible subscribe(). */
export declare function createStore<T>(initial: T): Store<T>;
