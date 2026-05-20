var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GetTasksRequestValidator_searchStringValidator, _GetTasksRequestValidator_searchReferenceValidator, _GetTasksRequestValidator_searchTokenValidator;
import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
import { isNotNullOrUndefined } from "../../../utils/type-utils.js";
import { SearchReferenceValidator } from "../requests/search-reference.js";
import { SearchStringValidator } from "../requests/search-string.js";
import { SearchTokenValidator } from "../requests/search-token.js";
/**
 * Validator for GetTasks request inputs.
 */
class GetTasksRequestValidator extends PagedRequestValidator {
    constructor() {
        super(...arguments);
        _GetTasksRequestValidator_searchStringValidator.set(this, new SearchStringValidator());
        _GetTasksRequestValidator_searchReferenceValidator.set(this, new SearchReferenceValidator());
        _GetTasksRequestValidator_searchTokenValidator.set(this, new SearchTokenValidator());
    }
    validate(data, errors) {
        super.validate(data, errors);
        // Validate SearchString fields
        if (isNotNullOrUndefined(data.id)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchStringValidator, "f").validate(data.id, errors);
        }
        // Validate SearchToken fields
        if (isNotNullOrUndefined(data.code)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchTokenValidator, "f").validate(data.code, errors);
        }
        if (isNotNullOrUndefined(data.tag)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchTokenValidator, "f").validate(data.tag, errors);
        }
        if (isNotNullOrUndefined(data.status)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchTokenValidator, "f").validate(data.status, errors);
        }
        if (isNotNullOrUndefined(data.performer)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchTokenValidator, "f").validate(data.performer, errors);
        }
        if (isNotNullOrUndefined(data.identifier)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchTokenValidator, "f").validate(data.identifier, errors);
        }
        // Validate SearchReference fields
        if (isNotNullOrUndefined(data.subject)) {
            __classPrivateFieldGet(this, _GetTasksRequestValidator_searchReferenceValidator, "f").validate(data.subject, errors);
        }
    }
}
_GetTasksRequestValidator_searchStringValidator = new WeakMap(), _GetTasksRequestValidator_searchReferenceValidator = new WeakMap(), _GetTasksRequestValidator_searchTokenValidator = new WeakMap();
/**
 * Request object for fetching Task resources.
 * @category Requests
 * @title GetTasksRequest
 * @excerpt Request object for fetching Task FHIR resources with validation
 */
export class GetTasksRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new GetTasksRequestValidator();
    }
}
