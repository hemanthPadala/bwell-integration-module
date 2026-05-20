import type { SearchDate, SearchReference, SearchString } from "../../../graphql/schema.js";
import { ErrorsCollector, PagedRequest, PagedRequestInput, PagedRequestValidator } from "../../../requests/index.js";
import { FieldSortOrder } from "../requests/field-sort-order.js";
/**
 * Input type for ExplanationOfBenefit FHIR resource requests.
 * @category Inputs
 * @title ExplanationOfBenefitRequestInput
 * @excerpt Input for ExplanationOfBenefit query with filters and pagination
 */
export type ExplanationOfBenefitRequestInput = PagedRequestInput & {
    id?: SearchString;
    lastUpdated?: SearchDate;
    sort?: FieldSortOrder[];
    patient?: SearchReference;
};
/**
 * Validator for ExplanationOfBenefit request inputs.
 * Validates the paged request properties as well as ExplanationOfBenefit-specific search parameters.
 */
declare class ExplanationOfBenefitRequestValidator extends PagedRequestValidator<ExplanationOfBenefitRequestInput> {
    #private;
    /**
     * Validates the paged request properties as well as ExplanationOfBenefit-specific search parameters.
     * @param data ExplanationOfBenefitRequestInput to validate
     * @param errors ErrorsCollector to collect validation errors
     */
    validate(data: ExplanationOfBenefitRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for fetching ExplanationOfBenefit FHIR resources.
 * @category Requests
 * @title ExplanationOfBenefitsRequest
 * @excerpt Request object for fetching ExplanationOfBenefit FHIR resources with validation
 */
export declare class ExplanationOfBenefitsRequest extends PagedRequest<ExplanationOfBenefitRequestInput> {
    protected validator: ExplanationOfBenefitRequestValidator;
}
export {};
