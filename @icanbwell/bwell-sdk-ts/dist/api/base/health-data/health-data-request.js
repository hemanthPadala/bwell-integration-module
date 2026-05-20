var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _HealthDataRequestValidator_groupCodeValidator, _HealthDataRequestValidator_searchDateValidator, _MedicationDispenseRequestValidator_prescriptionValidator, _MedicationDispenseRequestValidator_searchDateValidator, _MedicationRequestRequestValidator_medicationCodeValidator, _MedicationStatementRequestValidator_medicationCodeValidator;
import { PagedRequest, PagedRequestValidator, } from "../../../requests/index.js";
import { SearchDateValidator } from "../requests/search-date.js";
import { SearchTokenValidator } from "../requests/search-token.js";
/**
 * Validator for health data requests.
 */
export class HealthDataRequestValidator extends PagedRequestValidator {
    constructor() {
        super(...arguments);
        _HealthDataRequestValidator_groupCodeValidator.set(this, new SearchTokenValidator());
        _HealthDataRequestValidator_searchDateValidator.set(this, new SearchDateValidator());
    }
    /**
     * Validates the paged request properties, as well as groupCode and lastUpdated.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        super.validate(data, errors);
        if (data.groupCode) {
            __classPrivateFieldGet(this, _HealthDataRequestValidator_groupCodeValidator, "f").validate(data.groupCode, errors);
        }
        if (data.lastUpdated) {
            __classPrivateFieldGet(this, _HealthDataRequestValidator_searchDateValidator, "f").validate(data.lastUpdated, errors);
        }
    }
}
_HealthDataRequestValidator_groupCodeValidator = new WeakMap(), _HealthDataRequestValidator_searchDateValidator = new WeakMap();
export class PrescriptionValidator {
    validate(data, errors) {
        if (data.length === 0) {
            errors.add("Prescription array must not be empty.");
        }
    }
}
/**
 * Validator for health data requests.
 */
export class MedicationDispenseRequestValidator extends PagedRequestValidator {
    constructor() {
        super(...arguments);
        _MedicationDispenseRequestValidator_prescriptionValidator.set(this, new PrescriptionValidator());
        _MedicationDispenseRequestValidator_searchDateValidator.set(this, new SearchDateValidator());
    }
    /**
     * Validates the paged request properties, as well as prescription and lastUpdated.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        super.validate(data, errors);
        if (data.lastUpdated !== undefined) {
            __classPrivateFieldGet(this, _MedicationDispenseRequestValidator_searchDateValidator, "f").validate(data.lastUpdated, errors);
        }
        if (data.prescription !== undefined) {
            __classPrivateFieldGet(this, _MedicationDispenseRequestValidator_prescriptionValidator, "f").validate(data.prescription, errors);
        }
    }
}
_MedicationDispenseRequestValidator_prescriptionValidator = new WeakMap(), _MedicationDispenseRequestValidator_searchDateValidator = new WeakMap();
/**
 * Validator for binary requests.
 */
export class BinaryRequestValidator extends PagedRequestValidator {
    /**
     * Validates the paged request properties, as well as ids array.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        var _a;
        super.validate(data, errors);
        if (!((_a = data === null || data === void 0 ? void 0 : data.ids) === null || _a === void 0 ? void 0 : _a.length)) {
            errors.add(`ids must not be empty`);
        }
    }
}
/**
 * Base request object for fetching health data.
 * @category Requests
 * @title HealthDataRequest
 * @excerpt Base request object for fetching health data
 */
export class HealthDataRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new HealthDataRequestValidator();
    }
}
/**
 * Request object for fetching allergy intolerance data.
 * @category Requests
 * @title AllergyIntolerancesRequest
 * @excerpt Request object for fetching allergy intolerance data
 */
export class AllergyIntolerancesRequest extends HealthDataRequest {
}
/**
 * Request object for fetching allergy intolerance group data.
 * @category Requests
 * @title AllergyIntoleranceGroupsRequest
 * @excerpt Request object for fetching allergy intolerance group data
 */
export class AllergyIntoleranceGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching conditions data.
 * @category Requests
 * @title ConditionsRequest
 * @excerpt Request object for fetching conditions data
 */
export class ConditionsRequest extends HealthDataRequest {
}
/**
 * Request object for fetching condition groups data.
 * @category Requests
 * @title ConditionGroupsRequest
 * @excerpt Request object for fetching condition groups data
 */
export class ConditionGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching document references data.
 * @category Requests
 * @title DocumentReferencesRequest
 * @excerpt Request object for fetching document references data
 */
export class DocumentReferencesRequest extends HealthDataRequest {
}
/**
 * Request object for fetching labs data.
 * @category Requests
 * @title LabsRequest
 * @excerpt Request object for fetching labs data
 */
export class LabsRequest extends HealthDataRequest {
}
/**
 * Request object for fetching lab groups data.
 * @category Requests
 * @title LabGroupsRequest
 * @excerpt Request object for fetching lab groups data
 */
export class LabGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching care plan data.
 * @category Requests
 * @title CarePlansRequest
 * @excerpt Request object for fetching care plan data
 */
export class CarePlansRequest extends HealthDataRequest {
}
/**
 * Request object for fetching care team data.
 * @category Requests
 * @title CareTeamsRequest
 * @excerpt Request object for fetching care team data
 */
export class CareTeamsRequest extends PagedRequest {
}
/**
 * Request object for fetching care plan groups data.
 * @category Requests
 * @title CarePlanGroupsRequest
 * @excerpt Request object for fetching care plan groups data
 */
export class CarePlanGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching encounters data.
 * @category Requests
 * @title EncountersRequest
 * @excerpt Request object for fetching encounters data
 */
export class EncountersRequest extends HealthDataRequest {
}
/**
 * Request object for fetching encounter groups data.
 * @category Requests
 * @title EncounterGroupsRequest
 * @excerpt Request object for fetching encounter groups data
 */
export class EncounterGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching immunization data.
 * @category Requests
 * @title ImmunizationsRequest
 * @excerpt Request object for fetching immunization data
 */
export class ImmunizationsRequest extends HealthDataRequest {
}
/**
 * Request object for fetching immunization groups data.
 * @category Requests
 * @title ImmunizationGroupsRequest
 * @excerpt Request object for fetching immunization groups data
 */
export class ImmunizationGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching procedure data.
 * @category Requests
 * @title ProceduresRequest
 * @excerpt Request object for fetching procedure data
 */
export class ProceduresRequest extends HealthDataRequest {
}
/**
 * Request object for fetching procedure groups data.
 * @category Requests
 * @title ProcedureGroupsRequest
 * @excerpt Request object for fetching procedure groups data
 */
export class ProcedureGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching vital signs data.
 * @category Requests
 * @title VitalSignsRequest
 * @excerpt Request object for fetching vital signs data
 */
export class VitalSignsRequest extends HealthDataRequest {
}
/**
 * Request object for fetching vital sign groups data.
 * @category Requests
 * @title VitalSignGroupsRequest
 * @excerpt Request object for fetching vital sign groups data
 */
export class VitalSignGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching device metric groups data (non-lab observations).
 * @category Requests
 * @title DeviceMetricGroupsRequest
 * @excerpt Request object for fetching device metric groups data
 */
export class DeviceMetricGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching DiagnosticReport Lab Groups
 * @category Requests
 * @title DiagnosticReportLabGroupsRequest
 * @excerpt Request object for fetching DiagnosticReport Lab Groups
 */
export class DiagnosticReportLabGroupsRequest extends PagedRequest {
}
export class MedicationRequestRequestValidator extends MedicationDispenseRequestValidator {
    constructor() {
        super(...arguments);
        _MedicationRequestRequestValidator_medicationCodeValidator.set(this, new SearchTokenValidator());
    }
    /**
     * Validates the paged request properties, as well as prescription and lastUpdated.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        super.validate(data, errors);
        if (data.medicationCode !== undefined) {
            __classPrivateFieldGet(this, _MedicationRequestRequestValidator_medicationCodeValidator, "f").validate(data.medicationCode, errors);
        }
    }
}
_MedicationRequestRequestValidator_medicationCodeValidator = new WeakMap();
/**
 * Request object for fetching medication dispense data.
 * @category Requests
 * @title MedicationDispenseRequest
 * @excerpt Request object for fetching medication dispense data
 */
export class MedicationDispenseRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new MedicationDispenseRequestValidator();
    }
}
/**
 * Request object for fetching medication request data.
 * @category Requests
 * @title MedicationRequestRequest
 * @excerpt Request object for fetching medication request data
 */
export class MedicationRequestRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new MedicationRequestRequestValidator();
    }
}
export class MedicationStatementRequestValidator extends HealthDataRequestValidator {
    constructor() {
        super(...arguments);
        _MedicationStatementRequestValidator_medicationCodeValidator.set(this, new SearchTokenValidator());
    }
    /**
     * Validates the health data request properties as well as medicationCode.
     * @param data
     * @param errors
     */
    validate(data, errors) {
        super.validate(data, errors);
        if (data.medicationCode !== undefined) {
            __classPrivateFieldGet(this, _MedicationStatementRequestValidator_medicationCodeValidator, "f").validate(data.medicationCode, errors);
        }
    }
}
_MedicationStatementRequestValidator_medicationCodeValidator = new WeakMap();
/**
 * Request object for fetching medication statement data.
 * @category Requests
 * @title MedicationStatementsRequest
 * @excerpt Request object for fetching medication statement data
 */
export class MedicationStatementsRequest extends HealthDataRequest {
    constructor() {
        super(...arguments);
        this.validator = new MedicationStatementRequestValidator();
    }
}
/**
 * Request object for fetching medication groups data.
 * @category Requests
 * @title MedicationGroupsRequest
 * @excerpt Request object for fetching medication groups data
 */
export class MedicationGroupsRequest extends PagedRequest {
}
/**
 * Request object for fetching Binary data.
 * @category Requests
 * @title BinaryRequest
 * @excerpt Request object for fetching Binary data
 */
export class BinaryRequest extends PagedRequest {
    constructor() {
        super(...arguments);
        this.validator = new BinaryRequestValidator();
    }
}
/**
 * Request object for fetching diagnostic reports data.
 * @category Requests
 * @title DiagnosticReportsRequest
 * @excerpt Request object for fetching diagnostic reports data
 */
export class DiagnosticReportsRequest extends HealthDataRequest {
}
