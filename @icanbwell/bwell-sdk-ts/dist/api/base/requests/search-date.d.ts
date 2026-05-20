import { ErrorsCollector, Validator } from "../../../requests/index.js";
/**
 * Search criteria for date-based filtering. Supports various date comparison operators.
 * @category Inputs
 * @title SearchDate
 * @excerpt Search criteria for date-based filtering
 */
export type SearchDate = {
    values?: SearchDateValue[];
};
/**
 * Date value with comparison operators for filtering (equals, greater than, less than, etc.).
 * @category Inputs
 * @title SearchDateValue
 * @excerpt Date value with comparison operators
 */
export type SearchDateValue = {
    equals?: Date;
    notEquals?: Date;
    greaterThan?: Date;
    greaterThanOrEqualTo?: Date;
    lessThan?: Date;
    lessThanOrEqualTo?: Date;
    endsBefore?: Date;
    approximately?: Date;
};
/**
 * Validator for SearchDate objects.
 */
export declare class SearchDateValidator implements Validator<SearchDate> {
    #private;
    /**
     * Ensures that at least one SearchDateValue is set and that conflicting operators are not set.
     * @param data
     * @param errors
     * @returns
     */
    validate(data: SearchDate, errors: ErrorsCollector): void;
}
