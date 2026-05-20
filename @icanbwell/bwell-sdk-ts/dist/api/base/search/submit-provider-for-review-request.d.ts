import { BaseRequest } from "../../../requests/index.js";
/**
 * Parameters for submitting a provider or facility request
 * @category Inputs
 * @title SubmitProviderForReviewRequestInput
 * @excerpt Input parameters for submitting a provider or facility for review
 */
export type SubmitProviderForReviewRequestInput = {
    /**
     * Institution of the provider or facility
     */
    institution?: string;
    /**
     * Provider name
     */
    provider?: string;
    /**
     * State where the provider or facility is located
     */
    state?: string;
    /**
     * City where the provider or facility is located
     */
    city?: string;
};
/**
 * Request class for submitting a provider or facility for review.
 * @category Requests
 * @title SubmitProviderForReviewRequest
 * @excerpt Request for submitting a provider or facility for review
 */
export declare class SubmitProviderForReviewRequest extends BaseRequest<SubmitProviderForReviewRequestInput> {
}
