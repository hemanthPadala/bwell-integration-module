import { CategoryCode as GraphQLCategoryCode } from "../../../graphql/schema.js";
import { CategoryCode } from "../../../models/enums/index.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for getting user consents. Requires a category to filter consents by.
 * @category Inputs
 * @title GetConsentsRequestInput
 * @excerpt Input for getting user consents by category
 */
export type GetConsentsRequestInput = {
    category: CategoryCode;
};
export type GetConsentRequestData = {
    categoryCode: GraphQLCategoryCode;
};
export declare class GetConsentsRequestValidator implements Validator<GetConsentsRequestInput> {
    validate(data: GetConsentsRequestInput, errors: ErrorsCollector): void;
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
export declare class GetConsentsRequest extends ValidationRequest<GetConsentsRequestInput> {
    protected validator: Validator<GetConsentsRequestInput>;
}
