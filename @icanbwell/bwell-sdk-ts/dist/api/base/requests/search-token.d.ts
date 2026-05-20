import { ErrorsCollector, Validator } from "../../../requests/index.js";
/**
 * Token value with system, code, and display for structured search criteria.
 * @category Inputs
 * @title SearchTokenValue
 * @excerpt Token value with system, code, and display
 */
export type SearchTokenValue = {
    system?: string;
    code?: string;
    value?: string;
};
/**
 * Negated search token value that extends SearchTokenValue with additional values array.
 * @category Inputs
 * @title NotSearchTokenValue
 * @excerpt Negated search token value with values array
 */
export type NotSearchTokenValue = SearchTokenValue & {
    values?: SearchTokenValue[];
};
/**
 * Search criteria for token-based filtering. Supports single values, multiple values, or negation.
 * @category Inputs
 * @title SearchToken
 * @excerpt Search criteria for token-based filtering
 */
export type SearchToken = {
    values?: SearchTokenValue[];
    value?: SearchTokenValue;
    notEquals?: NotSearchTokenValue;
};
/**
 * Validator for group codes.
 */
export declare class SearchTokenValidator implements Validator<SearchToken> {
    #private;
    /**
     * Ensures that at least one Coding is set and that each Coding has a non-null and non-empty value for system or code.
     * @param data
     * @param errors
     * @returns
     */
    validate(data: SearchToken, errors: ErrorsCollector): void;
}
export declare class SearchTokenValueValidator implements Validator<SearchTokenValue> {
    validate(data: SearchTokenValue, errors: ErrorsCollector): void;
}
