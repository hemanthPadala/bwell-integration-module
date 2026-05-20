import { SearchReference } from "../../../graphql/schema.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for fetching cancellation reasons. Requires organization reference to get applicable reasons.
 * @category Inputs
 * @title CancellationReasonsRequestInput
 * @excerpt Input for fetching cancellation reasons by organization
 */
export type CancellationReasonsRequestInput = {
    organization: SearchReference;
};
/**
 * Validator for CancellationReasonsRequestInput.
 * Ensures that organization is present and has a non-empty value.
 */
declare class CancellationReasonsRequestValidator implements Validator<CancellationReasonsRequestInput> {
    validate(data: CancellationReasonsRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for fetching cancellation reasons.
 * @category Requests
 * @title CancellationReasonsRequest
 * @excerpt Request object for fetching cancellation reasons
 */
export declare class CancellationReasonsRequest extends ValidationRequest<CancellationReasonsRequestInput> {
    protected validator: CancellationReasonsRequestValidator;
}
export {};
