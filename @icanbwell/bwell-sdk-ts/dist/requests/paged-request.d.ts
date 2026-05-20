import { ValidationRequest } from "./request.js";
import { ErrorsCollector, Validator } from "./validator.js";
/**
 * Input type for paged requests. Specifies pagination parameters.
 * @category Inputs
 * @title PagedRequestInput
 * @excerpt Input type for paged requests
 */
export type PagedRequestInput = {
    page: number;
    pageSize?: number;
};
/**
 * Request data type for paged requests
 * @private
 * @title PagedRequestRequestData
 * @excerpt Request data type for paged requests
 
 */
export type PagedRequestRequestData = Required<PagedRequestInput>;
/**
 * Maximum page size for paged requests
 * @private
 * @title MAX_PAGE_SIZE
 * @excerpt Maximum page size for paged requests
 
 */
export declare const MAX_PAGE_SIZE = 100;
/**
 * Default page size for paged requests
 * @private
 * @title DEFAULT_PAGE_SIZE
 * @excerpt Default page size for paged requests
 
 */
export declare const DEFAULT_PAGE_SIZE = 20;
/**
 * Validator for paged requests. Ensures that the page is a positive number and the page size is a positive number less than or equal to MAX_PAGE_SIZE.
 * @private
 * @title PagedRequestValidator
 * @excerpt Validator for paged requests. Ensures that the page is a positive number and the page size is a positive number less than or equal to MAX_PAGE_SIZE
 
 */
export declare class PagedRequestValidator<T extends PagedRequestInput> implements Validator<T> {
    #private;
    /**
     * Validate the page and pageSize properties of the input data.
     * @param data
     * @param errors
     */
    validate(data: T, errors: ErrorsCollector): void;
}
/**
 * Base request object for fetching paged data.
 * @category Requests
 * @title PagedRequest
 * @excerpt Base request object for fetching paged data
 
 */
export declare class PagedRequest<I extends PagedRequestInput = PagedRequestInput, T extends Required<PagedRequestInput> = I & Required<PagedRequestInput>> extends ValidationRequest<I, T & Required<PagedRequestInput>> {
    protected validator: PagedRequestValidator<I>;
    transformInput(input: I): T & Required<PagedRequestInput>;
}
