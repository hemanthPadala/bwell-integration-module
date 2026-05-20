import type { VerificationErrorCode } from "../enums/verification-error-code.js";
/**
 * Describes validation requirements, source(s), status and dates for one or more elements.
 * Used to track the verification status of identity and other validation processes.
 *
 * @category Models
 * @title VerificationResult
 * @excerpt Validation requirements and status tracking for identity verification
 */
export type VerificationResult = {
    /**
     * The type of resource being returned.
     */
    resourceType: string | null;
    /**
     * The logical id of the resource, as used in the URL for the resource.
     */
    id: string;
    /**
     * The validation status of the target.
     */
    status: string | null;
    /**
     * When the validation status was updated.
     */
    statusDate: string | null;
    /**
     * The date the validation was last performed.
     */
    lastPerformed: string | null;
    /**
     * The error code associated with the verification status (e.g., SERVER_ERROR, PERSON_MATCH_ERROR).
     */
    errorCode: VerificationErrorCode | null;
};
