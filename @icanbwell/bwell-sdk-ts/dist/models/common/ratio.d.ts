import { Quantity } from "./quantity.js";
/**
 * Represents a ratio of two quantities.
 * Used to express proportional relationships between two values in FHIR resources.
 *
 * @category Models
 * @title Ratio
 * @excerpt Represents a ratio of two quantities
 */
export type Ratio = {
    /** The numerator of the ratio */
    numerator: Quantity;
    /** The denominator of the ratio */
    denominator: Quantity;
};
