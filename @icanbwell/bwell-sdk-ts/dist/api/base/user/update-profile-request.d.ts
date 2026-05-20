import { PersonGender } from "../../../models/enums/index.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for updating user profile information. All fields are optional for partial updates.
 * @category Inputs
 * @title UpdateProfileRequestInput
 * @excerpt Input for updating user profile information
 */
export type UpdateProfileRequestInput = {
    id?: string;
    firstName?: string;
    lastName?: string;
    addressStreet?: string;
    addressUnit?: string;
    city?: string;
    stateOrProvidence?: string;
    postageOrZipCode?: string;
    homePhone?: string;
    mobilePhone?: string;
    workPhone?: string;
    email?: string;
    birthDate?: string;
    gender?: PersonGender;
};
export declare class UpdateProfileRequestValidator implements Validator<UpdateProfileRequestInput> {
    validate(data: UpdateProfileRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for updating user profile information.
 * @category Requests
 * @title UpdateProfileRequest
 * @excerpt Request object for updating user profile information
 */
export declare class UpdateProfileRequest extends ValidationRequest<UpdateProfileRequestInput> {
    protected validator: Validator<UpdateProfileRequestInput>;
}
