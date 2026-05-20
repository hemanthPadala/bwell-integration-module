import { ValidationRequest, } from "../../../requests/index.js";
import { isNullOrUndefined } from "../../../utils/type-utils.js";
/**
 * Validator for CancelAppointmentRequestInput.
 * Ensures that all required fields are present and valid.
 *
 * Validation rules:
 * - If cancelationReason is provided:
 *   - Must have at least one coding.
 *   - Must have at most one coding.
 *   - The coding must have a code.
 *   - The cancelationReason must have a text.
 */
class CancelAppointmentRequestValidator {
    /**
     * Validates the CancelAppointmentRequestInput.
     * @param data - The input data to validate.
     * @param errors - Collector for validation errors.
     */
    validate(data, errors) {
        if (isNullOrUndefined(data.cancelationReason)) {
            // Cancelation reason is not provided, no need to validate further
            return;
        }
        // Must have at least one coding
        if (isNullOrUndefined(data.cancelationReason.coding) ||
            data.cancelationReason.coding.length === 0) {
            errors.add("cancelationReason must have at least one coding");
            return;
        }
        // Every cancelation reason must have a code and system
        for (const coding of data.cancelationReason.coding) {
            if (isNullOrUndefined(coding === null || coding === void 0 ? void 0 : coding.code) ||
                isNullOrUndefined(coding === null || coding === void 0 ? void 0 : coding.system)) {
                errors.add("cancelationReason.coding must have a code and a system");
            }
        }
    }
}
/**
 * Represents a request for canceling an appointment within the health space.
 * This class extends the `ValidationRequest` to provide validation
 * for input data related to canceling an appointment.
 *
 * Usage:
 *   const req = new CancelAppointmentRequest(input);
 *   const validation = req.validate();
 *
 * @category Requests
 * @title CancelAppointmentRequest
 * @excerpt Represents a request for canceling an appointment within the health space
 */
export class CancelAppointmentRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        /**
         * The validator instance for this request.
         */
        this.validator = new CancelAppointmentRequestValidator();
    }
}
