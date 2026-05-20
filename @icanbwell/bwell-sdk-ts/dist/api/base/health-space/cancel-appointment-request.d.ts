import { CodeableConcept, Scalars } from "../../../graphql/schema.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for canceling an appointment. Requires the appointment ID and optionally a cancellation reason.
 * @category Inputs
 * @title CancelAppointmentRequestInput
 * @excerpt Input for canceling appointments with optional reason
 * @property id - The unique identifier of the appointment to be canceled.
 * @property cancelationReason - The reason for canceling the appointment (optional, FHIR CodeableConcept).
 */
export type CancelAppointmentRequestInput = {
    /**
     * The unique identifier of the appointment to be canceled.
     */
    id: Scalars["ID"]["input"];
    /**
     * The reason for canceling the appointment (FHIR CodeableConcept).
     */
    cancelationReason?: CodeableConcept;
};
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
declare class CancelAppointmentRequestValidator implements Validator<CancelAppointmentRequestInput> {
    /**
     * Validates the CancelAppointmentRequestInput.
     * @param data - The input data to validate.
     * @param errors - Collector for validation errors.
     */
    validate(data: CancelAppointmentRequestInput, errors: ErrorsCollector): void;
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
export declare class CancelAppointmentRequest extends ValidationRequest<CancelAppointmentRequestInput> {
    /**
     * The validator instance for this request.
     */
    protected validator: CancelAppointmentRequestValidator;
}
export {};
