var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/**
 * Default token storage implementation that stores tokens in memory.
 * @title InMemoryTokenStorage
 * @excerpt Default token storage implementation that stores tokens in memory
 */
export class InMemoryTokenStorage {
    constructor(storage = new Map()) {
        this.storage = storage;
    }
    get(key) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.storage.get(key);
        });
    }
    getMany(keys) {
        return __awaiter(this, void 0, void 0, function* () {
            const results = [];
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                results[i] = [key, this.storage.get(key)];
            }
            return results;
        });
    }
    set(key, value) {
        return __awaiter(this, void 0, void 0, function* () {
            this.storage.set(key, value);
        });
    }
    setMany(keyValues) {
        return __awaiter(this, void 0, void 0, function* () {
            for (const [k, v] of keyValues) {
                this.storage.set(k, v);
            }
        });
    }
    delete(key) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.storage.delete(key);
        });
    }
}
