import type { SearchDate, SearchReference, SearchString } from "../../../graphql/schema.js";
import { ErrorsCollector, PagedRequest, PagedRequestInput, PagedRequestValidator } from "../../../requests/index.js";
/**
 * Input type for Coverage FHIR resource requests.
 * @category Inputs
 * @title CoverageRequestInput
 * @excerpt Input for Coverage query with filters and pagination
 */
export type CoverageRequestInput = PagedRequestInput & {
    id?: SearchString;
    lastUpdated?: SearchDate;
    sort?: Array<string | null> | string;
    patient?: SearchReference;
    beneficiary?: SearchReference;
};
/**
 * Validator for Coverage request inputs.
 * Validates the paged request properties as well as Coverage-specific search parameters.
 */
declare class CoverageRequestValidator extends PagedRequestValidator<CoverageRequestInput> {
    #private;
    /**
     * Validates the paged request properties as well as Coverage-specific search parameters.
     * @param data CoverageRequestInput to validate
     * @param errors ErrorsCollector to collect validation errors
     */
    validate(data: CoverageRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for fetching Coverage FHIR resources.
 * @category Requests
 * @title CoveragesRequest
 * @excerpt Request object for fetching Coverage FHIR resources with validation
 */
export declare class CoveragesRequest extends PagedRequest<CoverageRequestInput> {
    protected validator: CoverageRequestValidator;
}
export {};
