/**
 * Checks that some value is not not null or undefined. This should tell TypeScript
 * that a value is of type T correctly.
 *
 * @param {T} data - The value to check
 * @returns {boolean} - True if the value is not null or undefined
 *
 * @example
 * let x: string | null;
 *
 * if (!isNotNullOrUndefined(x)) {
 *   // typescript knows that x is null or undefined
 *   return
 * }
 *
 * // TypeScript is ok with this since it knows that x cannot be null or undefined
 * // at this point
 *
 * x.toUpperCase();
 */
export declare function isNotNullOrUndefined<T>(data: NullishOrUndefined<T>): data is T;
export declare function isNullOrUndefined<T>(data: NullishOrUndefined<T>): data is Exclude<NullishOrUndefined<T>, T>;
export declare function isNotNullOrUndefinedOrEmptyString<T>(data: NullishOrUndefined<T>): data is T;
export declare function isNullOrUndefinedOrEmptyString<T>(data: NullishOrUndefined<T>): data is Exclude<NullishOrUndefined<T>, T>;
/**
 * Checks that some value is undefined.
 *
 * @param {T} data - Value to check
 * @returns {boolean} - True if value is undefined
 *
 * @example
 *
 * let x: string | undefined;
 *
 * if (isUndefined(x)) {
 *   // typescript knows that x is undefined
 *   return;
 * }
 *
 * // TypeScript knows that x is not undefined since we early return from the
 * // if statement above
 * x.toUpperCase();
 */
export declare function isUndefined<T>(data: T | null | undefined): data is undefined;
/**
 * Checks that a value is NOT undefined
 *
 * @param {T} data - Value to check
 * @returns {boolean} - True if value is not undefined
 */
export declare function isNotUndefined<T>(data: T | undefined): data is Exclude<T | undefined, undefined>;
export type Nullable<T> = T | null;
export type NullishOrUndefined<T> = T | null | undefined;
