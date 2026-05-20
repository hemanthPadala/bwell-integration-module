import { SearchReference } from "../../../graphql/schema.js";
import { ErrorsCollector, ValidationRequest } from "../../../requests/index.js";
import { SearchDate, SearchString, SearchToken } from "../requests/index.js";
/**
 * Input type for appointment requests. Used to specify filters and search criteria for appointments.
 * @category Inputs
 * @title AppointmentsRequestInput
 * @excerpt Input for appointment searches with filters
 */
export type AppointmentsRequestInput = {
    /**
     * The source[s] of the appointments to search for
     */
    _source?: SearchString;
    /**
     * The id[s] of the appointments to search for
     */
    _id?: SearchString;
    /**
     * The number of results to return
     */
    _count?: number;
    /**
     * The offset to start returning results from
     */
    _getpagesoffset?: number;
    /**
     * The date[s] filter of the appointments to search for
     */
    date?: SearchDate;
    /**
     * The supporting information[s] of the appointments to search for
     */
    supporting_info?: SearchReference;
    /**
     * Keys to sort the results by
     */
    _sort?: string[];
    /**
     * Keys to sort the results by status
     */
    status?: SearchToken;
};
/**
 * A validator class for validating appointment request inputs.
 * This class ensures that the provided data adheres to the expected structure
 * and constraints for appointment requests, including validation of search strings,
 * search dates, and pagination parameters.
 */
declare class AppointmentsRequestValidator {
    #private;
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
    validate(data: AppointmentsRequestInput, errors: ErrorsCollector): void;
}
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
export declare class AppointmentsRequest extends ValidationRequest<AppointmentsRequestInput> {
    protected validator: AppointmentsRequestValidator;
}
export {};
