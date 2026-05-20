import { ValidationError } from "../../../errors/index.js";
import { HealthResourcesBundle, ProviderReviewResult } from "../../../models/index.js";
import type { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import { BaseManagerError } from "../errors.js";
import { SearchHealthResourcesRequest } from "./search-health-resources-request.js";
import { SubmitProviderForReviewRequest } from "./submit-provider-for-review-request.js";
/**
 * Search Manager for healthcare provider and resource discovery.
 * Provides methods for searching health resources and submitting providers for review.
 *
 * @title SearchManager
 * @excerpt Search Manager for healthcare provider and resource discovery
 * @category Managers
 */
export interface SearchManager {
    /**
     * Searches for health resources based on the provided request.
     * Finds healthcare providers, facilities, and other health-related resources.
     *
     * @param {SearchHealthResourcesRequest} request - SearchHealthResourcesRequest instance containing the details of the search being requested
     * @returns {Promise<BWellQueryResult<HealthResourcesBundle, BaseManagerError | ValidationError>>} - An object containing the collection of matching search results
     * @experimental
     * @example
     * ```typescript
     * const results = await sdk.search.searchHealthResources(
     *   new SearchHealthResourcesRequest({
     *     search: 'cardiologist',
     *     searchLocation: { zipCode: '10001' }
     *   })
     * );
     * ```
     */
    searchHealthResources(request: SearchHealthResourcesRequest): Promise<BWellQueryResult<HealthResourcesBundle, BaseManagerError | ValidationError>>;
    /**
     * Submits a provider for review to be added as a new healthcare provider or facility to the directory.
     * The request undergoes an administrative approval process before inclusion.
     *
     * Users can provide details such as institution, provider name, state, and city to facilitate review and potential addition of the healthcare resource.
     *
     * @param {SubmitProviderForReviewRequest} request - Request class instance containing details of the provider or facility to be added
     * @returns {Promise<BWellTransactionResult<ProviderReviewResult, BaseManagerError>>} - Outcome of the submission and approval process
     * @example
     * ```typescript
     * await sdk.search.submitProviderForReview(
     *   new SubmitProviderForReviewRequest({
     *     provider: 'Dr. Jane Smith',
     *     institution: 'City Medical Center',
     *     city: 'Boston',
     *     state: 'MA'
     *   })
     * );
     * ```
     */
    submitProviderForReview(request: SubmitProviderForReviewRequest): Promise<BWellTransactionResult<ProviderReviewResult, BaseManagerError>>;
}
