import { EntryBundle, GroupedHealthDataResponse, HealthDataResponse, ResourceBundle } from "../../../models/common/bundle.js";
import { HealthDataRequest } from "./health-data-request.js";
/**
 * Interface for creating paginated responses for health queries.
 *
 * @private
 * @category Health Data
 * @title HealthDataResponseFactory
 * @excerpt Interface for creating paginated response bundles from GraphQL responses
 */
export interface HealthDataResponseFactory {
    /**
     * Creates a paginated SDK response from an raw FHIR bundle response.
     *
     * @param bundle - The raw GraphQL response data containing entries
     * @param request - Optional request containing pagination parameters
     * @returns Paginated bundle with type-safe data
     */
    transformHealthDataResult<T>(bundle: EntryBundle<T>, request: HealthDataRequest): HealthDataResponse<T>;
    /**
     * Creates a paginated SDK response from a raw grouped health data response.
     *
     * @param bundle - The GraphQL response data containing resources and paging_info
     * @returns Paginated bundle with type-safe data
     */
    transformGroupQueryResult<T>(bundle: ResourceBundle<T>): GroupedHealthDataResponse<T>;
}
