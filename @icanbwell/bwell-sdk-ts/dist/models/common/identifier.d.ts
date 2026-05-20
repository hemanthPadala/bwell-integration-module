import { CodeableConcept } from "./codeable-concept.js";
/**
 * Represents an identifier for uniquely identifying resources.
 * Used to provide business identifiers for FHIR resources.
 *
 * @category Models
 * @title Identifier
 * @excerpt Represents an identifier for uniquely identifying resources
 */
export type Identifier = {
    /** Unique id for the identifier */
    id: string | null;
    /** The namespace for the identifier value */
    system: string | null;
    /** The value that is unique within the system */
    value: string | null;
    /** Type of identifier */
    type: CodeableConcept | null;
};
