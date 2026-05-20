import type { Coding } from "./coding.js";
/**
 * Represents a CodeableConcept with text and coded values.
 * Used to represent concepts that can be coded in multiple systems.
 *
 * @category Models
 * @title CodeableConcept
 * @excerpt Represents a CodeableConcept with text and coded values
 */
export type CodeableConcept = {
    /** Code identifier */
    id: string | null;
    /** Plain text representation */
    text: string | null;
    /** Coded representation */
    coding: (Coding | null)[] | null;
};
