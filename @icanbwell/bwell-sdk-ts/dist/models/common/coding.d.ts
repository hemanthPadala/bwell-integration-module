/**
 * Represents a coding in FHIR/GraphQL-compatible format.
 * Used within CodeableConcepts for coded concepts.
 *
 * @category Models
 * @title Coding
 * @excerpt Represents a coding in FHIR/GraphQL-compatible format
 */
export type Coding = {
    /** Coding identifier */
    id: string | null;
    /** Code system URI */
    system: string | null;
    /** Display name */
    display: string | null;
    /** Code value */
    code: string | null;
};
