import { ErrorsCollector, PagedRequest, PagedRequestInput, PagedRequestValidator } from "../../../requests/index.js";
/**
 * Input type for medication knowledge requests. Used to fetch knowledge about specific medications.
 * @category Inputs
 * @title MedicationKnowledgeRequestInput
 * @excerpt Input for fetching medication knowledge by statement ID
 */
export type MedicationKnowledgeRequestInput = PagedRequestInput & {
    medicationStatementId: string;
};
/**
 * Validator for medication knowledge requests.
 */
export declare class MedicationKnowledgeRequestValidator extends PagedRequestValidator<MedicationKnowledgeRequestInput> {
    /**
     * Validates the paged request properties, as well as the medication statement id.
     * @param data
     * @param errors
     */
    validate(data: MedicationKnowledgeRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for fetching medication knowledge data.
 * @category Requests
 * @title MedicationKnowledgeRequest
 * @excerpt Request object for fetching medication knowledge data
 */
export declare class MedicationKnowledgeRequest extends PagedRequest<MedicationKnowledgeRequestInput> {
    protected validator: MedicationKnowledgeRequestValidator;
}
