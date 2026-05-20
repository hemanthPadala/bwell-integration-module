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
export function isNotNullOrUndefined(data) {
    return data !== null && data !== undefined;
}
export function isNullOrUndefined(data) {
    return data === null || data === undefined;
}
export function isNotNullOrUndefinedOrEmptyString(data) {
    return isNotNullOrUndefined(data) && data !== "";
}
export function isNullOrUndefinedOrEmptyString(data) {
    return data === null || data === undefined || data === "";
}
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
export function isUndefined(data) {
    return data === undefined;
}
/**
 * Checks that a value is NOT undefined
 *
 * @param {T} data - Value to check
 * @returns {boolean} - True if value is not undefined
 */
export function isNotUndefined(data) {
    return data !== undefined;
}
