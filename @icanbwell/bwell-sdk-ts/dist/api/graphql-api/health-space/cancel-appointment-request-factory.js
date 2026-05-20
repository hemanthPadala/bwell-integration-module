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
export class CancelAppointmentRequestFactory {
    /**
     * Creates the variables for the CancelAppointment GraphQL mutation.
     *
     * @param request - The CancelAppointmentRequest containing the appointment data.
     * @returns The variables object for the mutation, including appointment id, status, and cancelation reason.
     */
    create(request) {
        const input = request.data();
        return {
            appointment: {
                id: input.id,
                status: "CANCELLED",
                cancelationReason: input.cancelationReason,
            },
        };
    }
}
