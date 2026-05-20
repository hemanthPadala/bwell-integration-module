import { Quantity } from "./quantity.js";
/**
 * Represents a range of values with low and high boundaries.
 * Used to specify a range of quantities in FHIR resources.
 *
 * @category Models
 * @title Range
 * @excerpt Value range with low and high boundaries
 */
export type Range = {
    /** The low boundary of the range */
    low: Quantity;
    /** The high boundary of the range */
    high: Quantity;
};
