import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
import { isBlank } from "../../../utils/index.js";
/**
 * Validator for lab knowledge requests.
 */
export class LabKnowledgeRequestValidator extends PagedRequestValidator {
    /**
     * Validates the paged request properties, as well as the lab id.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        if (isBlank(data.labId)) {
            errors.add("The lab knowledge request must contain a lab id.");
        }
        super.validate(data, errors);
    }
}
/**
 * Request object for fetching lab knowledge data.
 * @category Requests
 * @title LabKnowledgeRequest
 * @excerpt Request object for fetching lab knowledge data
 */
export class LabKnowledgeRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new LabKnowledgeRequestValidator();
    }
}
