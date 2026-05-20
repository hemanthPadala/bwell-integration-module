/**
 * Represents an expression used in FHIR resources.
 * Used for computed values and conditional logic.
 *
 * @category Models
 * @title Expression
 * @excerpt Represents an expression used in FHIR resources
 */
export type Expression = {
    /** Natural language description */
    description: string | null;
    /** Short name assigned to expression */
    name: string | null;
    /** Expression language */
    language: string | null;
    /** Expression content */
    expression: string | null;
    /** Reference to expression definition */
    reference: string | null;
};
