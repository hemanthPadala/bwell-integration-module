export type GetManyResult = [string, string | undefined];
/**
 * Interface for storing tokens.
 * We might want to store more than one kind of token, so the interface is for a key-value store.
 * All methods are asynchronous, in cases of storage in the cloud, over the network, in a multi-step process, etc.
 * @title TokenStorage
 * @excerpt Interface for storing tokens
 */
export interface TokenStorage {
    /**
     * Get the value for a key.
     * @param key The key to look up the value.
     */
    get(key: string): Promise<string | undefined>;
    /**
     * Gets all keys at once. Returns list of key value pairs where the value is
     * `undefined` if not found.
     *
     * @param keys - List of keys to fetch.
     */
    getMany(keys: string[]): Promise<GetManyResult[]>;
    /**
     * Set the value for a key.
     * @param key The key to set the value.
     * @param value The value to set.
     */
    set(key: string, value: string): Promise<void>;
    /**
     * Sets many values at once.
     *
     * @param keyValues - List of key value pairs to set
     */
    setMany(keyValues: [string, string][]): Promise<void>;
    /**
     * Delete the value for a key.
     * @param key The key to delete the value.
     */
    delete(key: string): Promise<boolean>;
}
/**
 * Default token storage implementation that stores tokens in memory.
 * @title InMemoryTokenStorage
 * @excerpt Default token storage implementation that stores tokens in memory
 */
export declare class InMemoryTokenStorage {
    private storage;
    constructor(storage?: Map<string, string>);
    get(key: string): Promise<string | undefined>;
    getMany(keys: string[]): Promise<GetManyResult[]>;
    set(key: string, value: string): Promise<void>;
    setMany(keyValues: [string, string][]): Promise<void>;
    delete(key: string): Promise<boolean>;
}
