/**
 * Represents a measured amount with units.
 * Used for numeric values with associated units.
 *
 * @category Models
 * @title Quantity
 * @excerpt Measured amount with units representation
 */
export type Quantity = {
    /** The value of the measured amount */
    value: number | null;
    /** Unit representation */
    unit: string | null;
    /** Coded form of the unit */
    code: string | null;
    /** Comparator for the value */
    comparator: string | null;
    /** System that defines the coded unit form */
    system: string | null;
};
