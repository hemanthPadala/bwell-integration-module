import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
/**
 * Request for searching health resources.
 * @experimental
 * @category Requests
 * @title SearchHealthResourcesRequest
 * @excerpt Request class for searching health resources
 */
export class SearchHealthResourcesRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new SearchHealthResourcesRequestValidator();
    }
}
/**
 * Validator for SearchHealthResourcesRequestInput.
 * Validates the input data for searching health resources.
 */
class SearchHealthResourcesRequestValidator extends PagedRequestValidator {
    validate(data, errors) {
        super.validate(data, errors);
    }
}
