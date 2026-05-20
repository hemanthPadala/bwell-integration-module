import { isNotNullOrUndefined, isNullOrUndefined } from "./type-utils.js";
/**
 * Extracts SearchToken values to a string[].
 * If token.value and token.values are present, [token.value.value] is returned.
 * @param {SearchToken} token
 * @returns {string[]} Values from search token
 */
export function getSearchTokenValues(token) {
    var _a;
    if (isNotNullOrUndefined((_a = token.value) === null || _a === void 0 ? void 0 : _a.value)) {
        return [token.value.value];
    }
    if (isNullOrUndefined(token.values) || token.values.length === 0) {
        return [];
    }
    const values = [];
    for (const val of token.values) {
        if (val && val.value) {
            values.push(val.value);
        }
    }
    return values;
}
