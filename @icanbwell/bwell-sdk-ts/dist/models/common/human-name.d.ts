/**
 * Represents a human name with various components.
 * Used across all models to represent person names with full FHIR compatibility.
 *
 * @category Models
 * @title HumanName
 * @excerpt Represents a human name with various components
 */
export type HumanName = {
    /** Full name as text */
    text: string | null;
    /** Family name (surname) */
    family: string | null;
    /** Given names (first name, middle names) */
    given: (string | null)[] | null;
    /** Name prefixes (titles) */
    prefix: (string | null)[] | null;
    /** Name suffixes */
    suffix: (string | null)[] | null;
};
