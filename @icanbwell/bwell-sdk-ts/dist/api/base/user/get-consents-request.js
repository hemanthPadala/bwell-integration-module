import { ValidationRequest, } from "../../../requests/index.js";
import { isValidCategoryCode } from "./validators.js";
export class GetConsentsRequestValidator {
    validate(data, errors) {
        if (!isValidCategoryCode(data.category)) {
            errors.add(`Invalid consent category code: "${data.category}"`);
        }
    }
}
/**
 * Request object for fetching consents data.
 * @category Requests
 * @title GetConsentsRequest
 * @excerpt Request object for fetching consents data
 */
/**
 * Request object for fetching user consents.
 * @category Requests
 * @title GetConsentsRequest
 * @excerpt Request object for fetching user consents
 */
export class GetConsentsRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new GetConsentsRequestValidator();
    }
}
