/**
 * Outcome of an operation that doesn't result in a resource or bundle being returned.
 * Information about the success/failure of an action.
 *
 * @category Models
 * @title OperationOutcome
 * @excerpt Outcome of an operation that doesn't result in...
 */
export type OperationOutcome = {
    /**
     * The type of resource being returned.
     */
    resourceType: string | null;
    /**
     * An error, warning, or information message that results from a system action.
     */
    issue: OperationOutcomeIssue[] | null;
};
/**
 * A single issue associated with the action.
 * @title OperationOutcomeIssue
 * @excerpt A single issue associated with the action
 */
export type OperationOutcomeIssue = {
    /**
     * Error or warning code.
     */
    code: string | null;
    /**
     * Indicates how relevant the issue is to the overall success of the action.
     */
    severity: string | null;
    /**
     * Additional details about the error.
     */
    details: OperationOutcomeIssueDetails | null;
};
/**
 * Additional details about the error.
 * @title OperationOutcomeIssueDetails
 * @excerpt Additional details about the error
 */
export type OperationOutcomeIssueDetails = {
    /**
     * A human readable description of the error issue.
     */
    text: string | null;
};
