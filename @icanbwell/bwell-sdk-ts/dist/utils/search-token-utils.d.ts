import { SearchToken } from "../api/base/requests/index.js";
/**
 * Extracts SearchToken values to a string[].
 * If token.value and token.values are present, [token.value.value] is returned.
 * @param {SearchToken} token
 * @returns {string[]} Values from search token
 */
export declare function getSearchTokenValues(token: SearchToken): string[];
