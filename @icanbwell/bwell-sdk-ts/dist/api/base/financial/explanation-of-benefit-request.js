var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ExplanationOfBenefitRequestValidator_searchStringValidator, _ExplanationOfBenefitRequestValidator_searchDateValidator, _ExplanationOfBenefitRequestValidator_searchReferenceValidator;
import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
import { isNotUndefined } from "../../../utils/type-utils.js";
import { SearchDateValidator } from "../requests/search-date.js";
import { SearchReferenceValidator } from "../requests/search-reference.js";
import { SearchStringValidator } from "../requests/search-string.js";
/**
 * Validator for ExplanationOfBenefit request inputs.
 * Validates the paged request properties as well as ExplanationOfBenefit-specific search parameters.
 */
class ExplanationOfBenefitRequestValidator extends PagedRequestValidator {
    constructor() {
        super(...arguments);
        _ExplanationOfBenefitRequestValidator_searchStringValidator.set(this, new SearchStringValidator());
        _ExplanationOfBenefitRequestValidator_searchDateValidator.set(this, new SearchDateValidator());
        _ExplanationOfBenefitRequestValidator_searchReferenceValidator.set(this, new SearchReferenceValidator());
    }
    /**
     * Validates the paged request properties as well as ExplanationOfBenefit-specific search parameters.
     * @param data ExplanationOfBenefitRequestInput to validate
     * @param errors ErrorsCollector to collect validation errors
     */
    validate(data, errors) {
        super.validate(data, errors);
        // Validate SearchString fields
        if (isNotUndefined(data.id)) {
            __classPrivateFieldGet(this, _ExplanationOfBenefitRequestValidator_searchStringValidator, "f").validate(data.id, errors);
        }
        // Validate SearchDate fields
        if (isNotUndefined(data.lastUpdated)) {
            __classPrivateFieldGet(this, _ExplanationOfBenefitRequestValidator_searchDateValidator, "f").validate(data.lastUpdated, errors);
        }
        // Validate SearchReference fields
        if (isNotUndefined(data.patient)) {
            __classPrivateFieldGet(this, _ExplanationOfBenefitRequestValidator_searchReferenceValidator, "f").validate(data.patient, errors);
        }
    }
}
_ExplanationOfBenefitRequestValidator_searchStringValidator = new WeakMap(), _ExplanationOfBenefitRequestValidator_searchDateValidator = new WeakMap(), _ExplanationOfBenefitRequestValidator_searchReferenceValidator = new WeakMap();
/**
 * Request object for fetching ExplanationOfBenefit FHIR resources.
 * @category Requests
 * @title ExplanationOfBenefitsRequest
 * @excerpt Request object for fetching ExplanationOfBenefit FHIR resources with validation
 */
export class ExplanationOfBenefitsRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new ExplanationOfBenefitRequestValidator();
    }
}
