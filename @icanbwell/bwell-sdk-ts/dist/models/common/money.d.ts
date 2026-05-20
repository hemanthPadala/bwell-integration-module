/**
 * Represents a monetary amount with currency.
 * An amount of economic utility in some recognized currency.
 *
 * @category Models
 * @title Money
 * @excerpt Monetary amount with currency
 * @see https://www.hl7.org/fhir/datatypes.html#Money
 */
export type Money = {
    /** Numerical value (with implicit precision) */
    value: number | null;
    /** ISO 4217 Currency Code */
    currency: string | null;
};
