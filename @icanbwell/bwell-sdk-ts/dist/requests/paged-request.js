var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _PagedRequestValidator_instances, _PagedRequestValidator_validatePage, _PagedRequestValidator_validatePageSize;
import { ValidationRequest } from "./request.js";
/**
 * Maximum page size for paged requests
 * @private
 * @title MAX_PAGE_SIZE
 * @excerpt Maximum page size for paged requests
 
 */
export const MAX_PAGE_SIZE = 100;
/**
 * Default page size for paged requests
 * @private
 * @title DEFAULT_PAGE_SIZE
 * @excerpt Default page size for paged requests
 
 */
export const DEFAULT_PAGE_SIZE = 20;
/**
 * Validator for paged requests. Ensures that the page is a positive number and the page size is a positive number less than or equal to MAX_PAGE_SIZE.
 * @private
 * @title PagedRequestValidator
 * @excerpt Validator for paged requests. Ensures that the page is a positive number and the page size is a positive number less than or equal to MAX_PAGE_SIZE
 
 */
export class PagedRequestValidator {
    constructor() {
        _PagedRequestValidator_instances.add(this);
    }
    /**
     * Validate the page and pageSize properties of the input data.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        __classPrivateFieldGet(this, _PagedRequestValidator_instances, "m", _PagedRequestValidator_validatePage).call(this, data.page, errors);
        __classPrivateFieldGet(this, _PagedRequestValidator_instances, "m", _PagedRequestValidator_validatePageSize).call(this, data.pageSize, errors);
    }
}
_PagedRequestValidator_instances = new WeakSet(), _PagedRequestValidator_validatePage = function _PagedRequestValidator_validatePage(page, errors) {
    if (page < 0) {
        errors.add("page must be a positive number");
    }
}, _PagedRequestValidator_validatePageSize = function _PagedRequestValidator_validatePageSize(pageSize, errors) {
    if (pageSize === undefined) {
        return;
    }
    if (pageSize <= 0) {
        errors.add("Page size must be greater than 0");
    }
    if (pageSize > MAX_PAGE_SIZE) {
        errors.add(`Page size must not exceed ${MAX_PAGE_SIZE}`);
    }
};
/**
 * Base request object for fetching paged data.
 * @category Requests
 * @title PagedRequest
 * @excerpt Base request object for fetching paged data
 
 */
export class PagedRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new PagedRequestValidator();
    }
    transformInput(input) {
        return Object.assign({ pageSize: DEFAULT_PAGE_SIZE }, input);
    }
}
