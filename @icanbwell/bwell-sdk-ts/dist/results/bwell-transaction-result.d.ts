import { type BWellError } from "../errors/index.js";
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
export declare abstract class BWellTransactionResult<T, E extends BWellError = BWellError> {
    /**
     * Returns true if Result is `BWellTransactionSuccess`
     * @returns {boolean}
     */
    abstract success(): this is BWellTransactionSuccess<T>;
    /**
     * Returns true if Result is `BWellTransactionFailure`
     * @returns {boolean}
     */
    abstract failure(): this is BWellTransactionFailure<T, E>;
    /**
     * If Result is a BWellTransactionSuccess, returns `T`.
     * Throws `E` if Result is `BWellTransactionFailure`
     *
     * @returns {T}
     * @throws {E}
     */
    abstract data(): T;
    /**
     * If Result is a `BWellTransactionFailure` returns `E`;
     * Throws `T` if result is `BWellTransactionSuccess`
     *
     * @returns {E}
     * @throws {T}
     */
    abstract error(): E;
    /**
     * Returns a `BWellQueryResult<T, E>`
     *
     * @returns {BWellQueryResult<T, E>}
     */
    abstract toQueryResult(): BWellQueryResult<T, E>;
    /**
     * Provides a `BWellTransactionSuccess` with the given data
     */
    static success<T>(data: T): BWellTransactionSuccess<T>;
    /**
     * Provides a `BWellTransactionFailure` with the given error
     */
    static failure<T, E extends BWellError>(error: E): BWellTransactionFailure<T, E>;
}
/**
 * Class representing a successful operation whose result can only be a success
 * and never a failure
 *
 * @typeParam T - The type of the successful result value
 * @title BWellTransactionSuccess
 * @excerpt Class representing a successful operation whose result can only be a success and never a failure
 */
export declare class BWellTransactionSuccess<T> extends BWellTransactionResult<T, never> {
    #private;
    constructor(data: T);
    data(): T;
    error(): never;
    success(): this is BWellTransactionSuccess<T>;
    failure(): this is BWellTransactionFailure<T, never>;
    toQueryResult(): BWellQueryResult<T, never>;
}
/**
 * Class representing a failed operation whose result can only be a failure
 * and never a success
 *
 * @typeParam T - The type of the successful result value (unused in failure)
 * @typeParam E - The type of the error, must extend BWellError (defaults to BWellError)
 * @title BWellTransactionFailure
 * @excerpt Class representing a failed operation whose result can only be a failure and never a success
 */
export declare class BWellTransactionFailure<T, E extends BWellError = BWellError> extends BWellTransactionResult<T, E> {
    #private;
    constructor(error: E);
    data(): never;
    error(): E;
    success(): this is BWellTransactionSuccess<T>;
    failure(): this is BWellTransactionFailure<T, E>;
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
    intoFailure<T>(): BWellTransactionResult<T, E>;
    toQueryResult<T>(): BWellQueryResult<T, E>;
}
