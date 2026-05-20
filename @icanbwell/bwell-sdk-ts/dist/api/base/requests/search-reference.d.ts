import { ErrorsCollector, Validator } from "../../../requests/index.js";
/**
 * Search criteria used to filter reference fields.
 * @category Inputs
 * @title SearchReference
 * @excerpt Search criteria for reference fields
 */
export type SearchReference = {
    value?: string;
};
/**
 * Error message for when reference value is empty
 */
export declare const EMPTY_REFERENCE_VALUE_ERROR = "SearchReference value should be a non-empty string";
/**
 * Validator for SearchReference objects.
 */
export declare class SearchReferenceValidator implements Validator<SearchReference> {
    /**
     * Ensures that the SearchReference value is a non-empty string if provided
     * @param data
     * @param errors
     * @returns
     */
    validate(data: SearchReference, errors: ErrorsCollector): void;
}
