var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _BWellTransactionSuccess_data, _BWellTransactionFailure_error;
import { BWellQueryResult } from "./bwell-query-result.js";
/**
 * Class representing a successful operation whose result can only be a success
 * or a failure.
 *
 * @typeParam T - The type of the successful result value
 * @typeParam E - The type of the error, must extend BWellError (defaults to BWellError)
 * @title BWellTransactionResult
 * @excerpt Class representing a successful operation whose result can only be a success or a failure
 */
export class BWellTransactionResult {
    /**
     * Provides a `BWellTransactionSuccess` with the given data
     */
    static success(data) {
        return new BWellTransactionSuccess(data);
    }
    /**
     * Provides a `BWellTransactionFailure` with the given error
     */
    static failure(error) {
        return new BWellTransactionFailure(error);
    }
}
/**
 * Class representing a successful operation whose result can only be a success
 * and never a failure
 *
 * @typeParam T - The type of the successful result value
 * @title BWellTransactionSuccess
 * @excerpt Class representing a successful operation whose result can only be a success and never a failure
 */
export class BWellTransactionSuccess extends BWellTransactionResult {
    constructor(data) {
        super();
        _BWellTransactionSuccess_data.set(this, void 0);
        __classPrivateFieldSet(this, _BWellTransactionSuccess_data, data, "f");
    }
    data() {
        return __classPrivateFieldGet(this, _BWellTransactionSuccess_data, "f");
    }
    error() {
        throw __classPrivateFieldGet(this, _BWellTransactionSuccess_data, "f");
    }
    success() {
        return true;
    }
    failure() {
        return false;
    }
    toQueryResult() {
        return new BWellQueryResult(this.data());
    }
}
_BWellTransactionSuccess_data = new WeakMap();
/**
 * Class representing a failed operation whose result can only be a failure
 * and never a success
 *
 * @typeParam T - The type of the successful result value (unused in failure)
 * @typeParam E - The type of the error, must extend BWellError (defaults to BWellError)
 * @title BWellTransactionFailure
 * @excerpt Class representing a failed operation whose result can only be a failure and never a success
 */
export class BWellTransactionFailure extends BWellTransactionResult {
    constructor(error) {
        super();
        _BWellTransactionFailure_error.set(this, void 0);
        __classPrivateFieldSet(this, _BWellTransactionFailure_error, error, "f");
    }
    data() {
        throw __classPrivateFieldGet(this, _BWellTransactionFailure_error, "f");
    }
    error() {
        return __classPrivateFieldGet(this, _BWellTransactionFailure_error, "f");
    }
    success() {
        return false;
    }
    failure() {
        return true;
    }
    /**
     * Returns a new BWellTransactionFailure cast with <T, E>.
     *
     * @example
     * // A BWellTransactionResult<number> could come back from some function.
     * let result: BWellTransactionResult<number>;
     *
     * if (result.failure()) {
     *   // but you need to return a BWellTransactionResult<string>.
     *   // Since BWellTransactionFailure does not contain data we can cast the result
     *   // into the type we need like this
     *   return result.intoFailure<string>();
     * }
     */
    intoFailure() {
        return BWellTransactionResult.failure(this.error());
    }
    toQueryResult() {
        return new BWellQueryResult(undefined, this.error());
    }
}
_BWellTransactionFailure_error = new WeakMap();
