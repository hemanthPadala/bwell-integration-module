import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
import { isBlank } from "../../../utils/index.js";
/**
 * Validator for medication knowledge requests.
 */
export class MedicationKnowledgeRequestValidator extends PagedRequestValidator {
    /**
     * Validates the paged request properties, as well as the medication statement id.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        if (isBlank(data.medicationStatementId)) {
            errors.add("The medication knowledge request must possess a medication statement id.");
        }
        super.validate(data, errors);
    }
}
/**
 * Request object for fetching medication knowledge data.
 * @category Requests
 * @title MedicationKnowledgeRequest
 * @excerpt Request object for fetching medication knowledge data
 */
export class MedicationKnowledgeRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new MedicationKnowledgeRequestValidator();
    }
}
