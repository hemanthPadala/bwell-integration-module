import { type BWellError } from "../errors/index.js";
/**
 * Used when just querying for data.
 * Can have data AND errors
 *
 * @typeParam T - The type of the data being queried
 * @typeParam E - The type of the error, must extend BWellError (defaults to BWellError)
 * @title BWellQueryResult
 * @excerpt Used when just querying for data
 */
export declare class BWellQueryResult<T, E extends BWellError = BWellError> {
    readonly data: T | undefined;
    readonly error?: E;
    constructor(data: T | undefined, error?: E | null);
    hasError(): boolean;
    static error<T, E extends BWellError>(error: E): BWellQueryResult<T, E>;
}
