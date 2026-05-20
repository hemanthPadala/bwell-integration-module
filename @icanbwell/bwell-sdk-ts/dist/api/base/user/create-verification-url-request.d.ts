import { BaseRequest } from "../../../requests/index.js";
/**
 * Input type for creating a verification URL. Optionally includes callback URL and attribute matching settings.
 * @category Inputs
 * @title CreateVerificationUrlRequestInput
 * @excerpt Input for creating verification URLs with optional settings
 */
export type CreateVerificationUrlRequestInput = {
    callbackUrl?: string;
    includeAttributeMatchingCheck?: boolean;
};
/**
 * Request object for creating a verification URL.
 * @category Requests
 * @title CreateVerificationUrlRequest
 * @excerpt Request object for creating a verification URL
 */
export declare class CreateVerificationUrlRequest extends BaseRequest<CreateVerificationUrlRequestInput> {
}
