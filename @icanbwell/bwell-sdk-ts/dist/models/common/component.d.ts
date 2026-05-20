import type { CodeableConcept } from "./codeable-concept.js";
import type { Extension } from "./extension.js";
import type { ReferenceRange } from "./reference-range.js";
/**
 * Represents a component with code, value, reference range, interpretation, and data absent reason.
 * Used in vital sign groups and other health data structures.
 *
 * @category Models
 * @title Component
 * @excerpt Represents a component with code, value, reference range,...
 */
export type Component = {
    /** Code identifying the component */
    code: CodeableConcept;
    /** Value of the component */
    value: Extension;
    /** Reference range for the component */
    referenceRange: ReferenceRange[];
    /** Interpretation of the component value */
    interpretation: CodeableConcept[];
    /** Reason why data is absent */
    dataAbsentReason: CodeableConcept;
};
