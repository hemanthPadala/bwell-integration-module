import { CancelAppointmentMutationVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { CancelAppointmentRequest } from "../../base/health-space/index.js";
/**
 * Factory for creating GraphQL mutation variables to cancel an appointment.
 *
 * This class implements the RequestFactory interface, converting a
 * CancelAppointmentRequest into the variables required for the
 * CancelAppointment GraphQL mutation.
 *
 * Example usage:
 *   const factory = new CancelAppointmentRequestFactory();
 *   const variables = factory.create(cancelRequest);
 */
export declare class CancelAppointmentRequestFactory implements RequestFactory<CancelAppointmentRequest, CancelAppointmentMutationVariables> {
    /**
     * Creates the variables for the CancelAppointment GraphQL mutation.
     *
     * @param request - The CancelAppointmentRequest containing the appointment data.
     * @returns The variables object for the mutation, including appointment id, status, and cancelation reason.
     */
    create(request: CancelAppointmentRequest): CancelAppointmentMutationVariables;
}
