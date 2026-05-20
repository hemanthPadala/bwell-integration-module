var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _AppointmentsRequestValidator_searchDateValidator, _AppointmentsRequestValidator_searchStringValidator, _AppointmentsRequestValidator_searchTokenValidator;
import { ValidationRequest, } from "../../../requests/index.js";
import { isBlank } from "../../../utils/string-utils.js";
import { isNotNullOrUndefined } from "../../../utils/type-utils.js";
import { SearchDateValidator } from "../requests/search-date.js";
import { SearchStringValidator } from "../requests/search-string.js";
import { SearchTokenValidator } from "../requests/search-token.js";
/**
 * A validator class for validating appointment request inputs.
 * This class ensures that the provided data adheres to the expected structure
 * and constraints for appointment requests, including validation of search strings,
 * search dates, and pagination parameters.
 */
class AppointmentsRequestValidator {
    constructor() {
        _AppointmentsRequestValidator_searchDateValidator.set(this, new SearchDateValidator());
        _AppointmentsRequestValidator_searchStringValidator.set(this, new SearchStringValidator());
        _AppointmentsRequestValidator_searchTokenValidator.set(this, new SearchTokenValidator());
    }
    /**
     * Validates the provided `AppointmentsRequestInput` data and collects any validation errors.
     *
     * @param data - The input data to validate, containing appointment request details.
     * @param errors - An instance of `ErrorsCollector` to collect validation errors.
     *
     * @remarks
     * - If `_source` is provided in the input, it is validated using the `#searchStringValidator`.
     * - If `date` is provided in the input, it is validated using the `#searchDateValidator`.
     * - Both `_count` and `_getpagesoffset` must either be provided together or omitted together.
     * - If `_count` is provided, its value must not be less than 0.
     * - If `_getpagesoffset` is provided, its value must not be less than 0.
     * - If `status` is provided, its value should not be null or undefined.
     *
     * @throws This method does not throw exceptions directly but collects errors in the `ErrorsCollector` instance.
     */
    validate(data, errors) {
        var _a;
        if (isNotNullOrUndefined(data._source)) {
            __classPrivateFieldGet(this, _AppointmentsRequestValidator_searchStringValidator, "f").validate(data._source, errors);
        }
        if (isNotNullOrUndefined(data.date)) {
            __classPrivateFieldGet(this, _AppointmentsRequestValidator_searchDateValidator, "f").validate(data.date, errors);
        }
        if (isNotNullOrUndefined(data._count) && data._count < 0) {
            errors.add("Value of count cannot be less than 0");
        }
        if (isNotNullOrUndefined(data._getpagesoffset) &&
            data._getpagesoffset < 0) {
            errors.add("Value of getpagesoffset cannot be less than 0");
        }
        if (isNotNullOrUndefined((_a = data.supporting_info) === null || _a === void 0 ? void 0 : _a.value) &&
            isBlank(data.supporting_info.value)) {
            errors.add("Supporting Information must have a non-empty value.");
        }
        if (isNotNullOrUndefined(data.status)) {
            __classPrivateFieldGet(this, _AppointmentsRequestValidator_searchTokenValidator, "f").validate(data.status, errors);
        }
    }
}
_AppointmentsRequestValidator_searchDateValidator = new WeakMap(), _AppointmentsRequestValidator_searchStringValidator = new WeakMap(), _AppointmentsRequestValidator_searchTokenValidator = new WeakMap();
/**
 * Represents a request for appointments within the health space.
 * This class extends the `ValidationRequest` to provide validation
 * for appointment-related input data.
 *
 * @extends ValidationRequest<AppointmentsRequestInput>
 * @category Requests
 * @title AppointmentsRequest
 * @excerpt Represents a request for appointments within the health space
 */
export class AppointmentsRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new AppointmentsRequestValidator();
    }
}
