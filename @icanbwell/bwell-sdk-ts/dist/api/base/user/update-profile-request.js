import { ValidationRequest, } from "../../../requests/index.js";
import { isUndefined } from "../../../utils/index.js";
import { isValidPersonGender } from "./validators.js";
export class UpdateProfileRequestValidator {
    validate(data, errors) {
        if (!isUndefined(data.gender) && !isValidPersonGender(data.gender)) {
            errors.add(`Invalid gender value: "${data.gender}"`);
        }
    }
}
/**
 * Request object for updating user profile information.
 * @category Requests
 * @title UpdateProfileRequest
 * @excerpt Request object for updating user profile information
 */
export class UpdateProfileRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new UpdateProfileRequestValidator();
    }
}
