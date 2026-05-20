/**
 * Concept within cancellation reason code system.
 * Represents individual cancellation reason codes and descriptions.
 *
 * @category Models
 * @title CancellationReasonConcept
 * @excerpt Concept within cancellation reason code system
 */
export type CancellationReasonConcept = {
    /** Cancellation reason code */
    code: string | null;
    /** Human-readable display text */
    display: string | null;
};
/**
 * Code system containing cancellation reasons.
 * Provides standardized reasons for appointment cancellation.
 *
 * @category Models
 * @title CancellationReasons
 * @excerpt Code system containing cancellation reasons
 */
export type CancellationReasons = {
    /** Unique code system identifier */
    id: string;
    /** Code system title */
    title: string | null;
    /** Code system URL */
    url: string | null;
    /** List of cancellation reason concepts */
    concept: (CancellationReasonConcept | null)[] | null;
};
