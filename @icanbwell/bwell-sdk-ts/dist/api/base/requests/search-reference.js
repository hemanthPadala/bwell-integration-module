import { isBlank, isNullOrUndefined } from "../../../utils/index.js";
/**
 * Error message for when reference value is empty
 */
export const EMPTY_REFERENCE_VALUE_ERROR = "SearchReference value should be a non-empty string";
/**
 * Validator for SearchReference objects.
 */
export class SearchReferenceValidator {
    /**
     * Ensures that the SearchReference value is a non-empty string if provided
     * @param data
     * @param errors
     * @returns
     */
    validate(data, errors) {
        if (isNullOrUndefined(data.value)) {
            return;
        }
        if (typeof data.value !== "string" || isBlank(data.value)) {
            errors.add(EMPTY_REFERENCE_VALUE_ERROR);
        }
    }
}
