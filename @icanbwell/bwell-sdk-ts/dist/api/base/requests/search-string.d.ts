import { ErrorsCollector, Validator } from "../../../requests/index.js";
/**
 * Search criteria for string-based filtering. Contains an array of string values to search for.
 * @category Inputs
 * @title SearchString
 * @excerpt Search criteria for string-based filtering
 */
export type SearchString = {
    values?: string[];
};
/**
 * Error message for when string values is empty
 */
export declare const EMPTY_STRING_VALUES_ERROR = "SearchStringValue should be a non-empty string";
/**
 * Validator for SearchString objects.
 */
export declare class SearchStringValidator implements Validator<SearchString> {
    /**
     * Ensures that at least one SearchStringValue is set and that it is non empty string
     * @param data
     * @param errors
     * @returns
     */
    validate(data: SearchString, errors: ErrorsCollector): void;
}
