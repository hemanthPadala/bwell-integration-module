/**
 * Represents an annotation or note with author and time information.
 * Used in FHIR resources to add notes and comments.
 *
 * @category Models
 * @title Annotation
 * @excerpt Represents an annotation or note with author and...
 */
export type Annotation = {
    /** Unique identifier for the annotation */
    id: string | null;
    /** Author of the annotation as string */
    authorString: string | null;
    /** When the annotation was made */
    time: string | null;
    /** The annotation text */
    text: string | null;
};
