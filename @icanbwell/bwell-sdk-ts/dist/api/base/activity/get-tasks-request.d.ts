import { ErrorsCollector, PagedRequest, PagedRequestInput, PagedRequestValidator } from "../../../requests/index.js";
import { SearchReference, SearchString, SearchToken } from "../requests/index.js";
/**
 * Input type for Task requests.
 * @category Inputs
 * @title GetTasksRequestInput
 * @excerpt Input for Task query with filters and pagination
 */
export type GetTasksRequestInput = PagedRequestInput & {
    id?: SearchString;
    identifier?: SearchToken;
    code?: SearchToken;
    tag?: SearchToken;
    status?: SearchToken;
    performer?: SearchToken;
    subject?: SearchReference;
};
/**
 * Validator for GetTasks request inputs.
 */
declare class GetTasksRequestValidator extends PagedRequestValidator<GetTasksRequestInput> {
    #private;
    validate(data: GetTasksRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for fetching Task resources.
 * @category Requests
 * @title GetTasksRequest
 * @excerpt Request object for fetching Task FHIR resources with validation
 */
export declare class GetTasksRequest extends PagedRequest<GetTasksRequestInput> {
    protected validator: GetTasksRequestValidator;
}
export {};
