import { ValidationRequest, } from "../../../requests/index.js";
import { isBlank, isUndefined } from "../../../utils/index.js";
import { isValidCategoryCode, isValidConsentProvisionType, isValidConsentStatus, } from "./validators.js";
export class CreateConsentRequestValidator {
    validate(data, errors) {
        if (!isValidConsentStatus(data.status)) {
            errors.add(`Invalid consent status: "${data.status}"`);
        }
        if (!isValidConsentProvisionType(data.provision)) {
            errors.add(`Invalid consent provision type: "${data.provision}"`);
        }
        // ensure provided category is valid
        if (!isValidCategoryCode(data.category)) {
            errors.add(`Invalid consent category code: "${data.category}"`);
        }
        if (!isUndefined(data.organizationId) && isBlank(data.organizationId)) {
            errors.add("organizationId cannot be empty");
        }
        // organizationId is required if category is proaAttestation
        if (data.category === "proaAttestation" &&
            isUndefined(data.organizationId)) {
            errors.add("organizationId must be provided when category is proaAttestation");
        }
    }
}
/**
 * Request object for creating a consent.
 * @category Requests
 * @title CreateConsentRequest
 * @excerpt Request object for creating a consent
 */
export class CreateConsentRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new CreateConsentRequestValidator();
    }
}
