/**
 * Options for BWellError constructor
 * @title BWellErrorOptions
 * @excerpt Options for BWellError constructor
 
 * @category Errors
 */
export type BWellErrorOptions = {
    cause: unknown;
};
/**
 * Base error class for the b.well SDK.
 * @title BWellError
 * @excerpt Base error class for the b.well SDK
 *
 * @example
 * ```typescript
 * throw new BWellError("An error occurred");
 * ```
 * @category Errors
 */
export declare class BWellError extends Error {
    cause?: unknown;
    constructor(message: string, options?: BWellErrorOptions);
    /**
     * Checks if the given error is a BWellError
     * @param e The error to check
     * @returns True if the error is a BWellError, false otherwise
     */
    static isBwellError(e: unknown): e is BWellError;
}
