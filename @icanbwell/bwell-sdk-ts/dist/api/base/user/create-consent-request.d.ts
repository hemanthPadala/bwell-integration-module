import { CategoryCode, ConsentProvisionType, ConsentStatus } from "../../../models/enums/index.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for creating user consents. Includes consent status, category, and provision details.
 * @category Inputs
 * @title CreateConsentRequestInput
 * @excerpt Input for creating user consents with status and provisions
 */
export type CreateConsentRequestInput = {
    status: ConsentStatus;
    provision: ConsentProvisionType;
    category: CategoryCode;
    organizationId?: string;
};
export declare class CreateConsentRequestValidator implements Validator<CreateConsentRequestInput> {
    validate(data: CreateConsentRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for creating a consent.
 * @category Requests
 * @title CreateConsentRequest
 * @excerpt Request object for creating a consent
 */
export declare class CreateConsentRequest extends ValidationRequest<CreateConsentRequestInput> {
    protected validator: Validator<CreateConsentRequestInput>;
}
