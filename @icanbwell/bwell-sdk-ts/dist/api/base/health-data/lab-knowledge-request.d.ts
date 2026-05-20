import { ErrorsCollector, PagedRequest, PagedRequestInput, PagedRequestValidator } from "../../../requests/index.js";
/**
 * Input type for lab knowledge requests. Used to fetch knowledge about specific labs.
 * @category Inputs
 * @title LabKnowledgeRequestInput
 * @excerpt Input for fetching lab knowledge by lab ID
 */
export type LabKnowledgeRequestInput = PagedRequestInput & {
    labId: string;
};
/**
 * Validator for lab knowledge requests.
 */
export declare class LabKnowledgeRequestValidator extends PagedRequestValidator<LabKnowledgeRequestInput> {
    /**
     * Validates the paged request properties, as well as the lab id.
     * @param data
     * @param errors
     */
    validate(data: LabKnowledgeRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for fetching lab knowledge data.
 * @category Requests
 * @title LabKnowledgeRequest
 * @excerpt Request object for fetching lab knowledge data
 */
export declare class LabKnowledgeRequest extends PagedRequest<LabKnowledgeRequestInput> {
    protected validator: LabKnowledgeRequestValidator;
}
