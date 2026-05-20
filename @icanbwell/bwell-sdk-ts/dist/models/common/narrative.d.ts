/**
 * Represents a text narrative with status.
 * Used in FHIR resources to provide human-readable content.
 *
 * @category Models
 * @title Narrative
 * @excerpt Represents a text narrative with status
 */
export type Narrative = {
    /** The narrative status */
    status: string | null;
    /** The XHTML content */
    div: string | null;
};
