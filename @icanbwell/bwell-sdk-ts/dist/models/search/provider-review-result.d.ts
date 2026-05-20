import { OperationOutcomeIssue } from "../common/operation-outcome.js";
/**
 * Provider review operation result.
 * Contains the outcome of a provider review operation with any issues encountered.
 *
 * @category Models
 * @title ProviderReviewResult
 * @excerpt Provider review operation result with resource type and issues
 */
export type ProviderReviewResult = {
    /** The type of resource being returned */
    resourceType: string | null;
    /** Any issues encountered during the provider review operation */
    issue: OperationOutcomeIssue[] | null;
};
