var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _CoverageRequestValidator_searchStringValidator, _CoverageRequestValidator_searchDateValidator, _CoverageRequestValidator_searchReferenceValidator;
import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
import { isNotUndefined } from "../../../utils/type-utils.js";
import { SearchDateValidator } from "../requests/search-date.js";
import { SearchReferenceValidator } from "../requests/search-reference.js";
import { SearchStringValidator } from "../requests/search-string.js";
/**
 * Validator for Coverage request inputs.
 * Validates the paged request properties as well as Coverage-specific search parameters.
 */
class CoverageRequestValidator extends PagedRequestValidator {
    constructor() {
        super(...arguments);
        _CoverageRequestValidator_searchStringValidator.set(this, new SearchStringValidator());
        _CoverageRequestValidator_searchDateValidator.set(this, new SearchDateValidator());
        _CoverageRequestValidator_searchReferenceValidator.set(this, new SearchReferenceValidator());
    }
    /**
     * Validates the paged request properties as well as Coverage-specific search parameters.
     * @param data CoverageRequestInput to validate
     * @param errors ErrorsCollector to collect validation errors
     */
    validate(data, errors) {
        super.validate(data, errors);
        // Validate SearchString fields
        if (isNotUndefined(data.id)) {
            __classPrivateFieldGet(this, _CoverageRequestValidator_searchStringValidator, "f").validate(data.id, errors);
        }
        // Validate SearchDate fields
        if (isNotUndefined(data.lastUpdated)) {
            __classPrivateFieldGet(this, _CoverageRequestValidator_searchDateValidator, "f").validate(data.lastUpdated, errors);
        }
        // Validate SearchReference fields
        if (isNotUndefined(data.beneficiary)) {
            __classPrivateFieldGet(this, _CoverageRequestValidator_searchReferenceValidator, "f").validate(data.beneficiary, errors);
        }
        if (isNotUndefined(data.patient)) {
            __classPrivateFieldGet(this, _CoverageRequestValidator_searchReferenceValidator, "f").validate(data.patient, errors);
        }
    }
}
_CoverageRequestValidator_searchStringValidator = new WeakMap(), _CoverageRequestValidator_searchDateValidator = new WeakMap(), _CoverageRequestValidator_searchReferenceValidator = new WeakMap();
/**
 * Request object for fetching Coverage FHIR resources.
 * @category Requests
 * @title CoveragesRequest
 * @excerpt Request object for fetching Coverage FHIR resources with validation
 */
export class CoveragesRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new CoverageRequestValidator();
    }
}
