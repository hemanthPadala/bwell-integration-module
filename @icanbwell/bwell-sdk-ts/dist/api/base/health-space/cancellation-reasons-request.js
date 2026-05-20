import { ValidationRequest, } from "../../../requests/index.js";
import { isNullOrUndefinedOrEmptyString } from "../../../utils/type-utils.js";
/**
 * Validator for CancellationReasonsRequestInput.
 * Ensures that organization is present and has a non-empty value.
 */
class CancellationReasonsRequestValidator {
    validate(data, errors) {
        var _a;
        if (isNullOrUndefinedOrEmptyString((_a = data.organization.value) === null || _a === void 0 ? void 0 : _a.trim())) {
            errors.add("Organization reference is required and must have a non-empty value.");
        }
    }
}
/**
 * Request object for fetching cancellation reasons.
 * @category Requests
 * @title CancellationReasonsRequest
 * @excerpt Request object for fetching cancellation reasons
 */
export class CancellationReasonsRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new CancellationReasonsRequestValidator();
    }
}
