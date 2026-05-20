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
export class BWellError extends Error {
    constructor(message, options) {
        super(message);
        this.name = "BWellError";
        if (options === null || options === void 0 ? void 0 : options.cause) {
            this.cause = options.cause;
        }
    }
    /**
     * Checks if the given error is a BWellError
     * @param e The error to check
     * @returns True if the error is a BWellError, false otherwise
     */
    static isBwellError(e) {
        return e instanceof BWellError;
    }
}
