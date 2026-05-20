import { isBlank, isNullOrUndefined } from "../../../utils/index.js";
/**
 * Error message for when string values is empty
 */
export const EMPTY_STRING_VALUES_ERROR = "SearchStringValue should be a non-empty string";
/**
 * Validator for SearchString objects.
 */
export class SearchStringValidator {
    /**
     * Ensures that at least one SearchStringValue is set and that it is non empty string
     * @param data
     * @param errors
     * @returns
     */
    validate(data, errors) {
        if (isNullOrUndefined(data.values)) {
            return;
        }
        let emptyStringPresent = false;
        for (const value of data.values) {
            if (isBlank(value)) {
                emptyStringPresent = true;
            }
        }
        if (emptyStringPresent) {
            errors.add(EMPTY_STRING_VALUES_ERROR);
        }
    }
}
