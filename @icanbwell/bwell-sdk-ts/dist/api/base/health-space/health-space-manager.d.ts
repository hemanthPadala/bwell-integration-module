import { AppointmentBundle, AppointmentUpdate, CancellationReasons } from "../../../models/health-space/index.js";
import { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import { BaseManagerError } from "../errors.js";
import { AppointmentsRequest } from "./appointments-request.js";
import { CancelAppointmentRequest } from "./cancel-appointment-request.js";
import { CancellationReasonsRequest } from "./cancellation-reasons-request.js";
/**
 * Health Space Manager for appointments, scheduling, and healthcare facility management.
 * Provides methods for managing appointments and cancelation handling.
 * @title HealthSpaceManager
 * @excerpt Health Space Manager for appointments, scheduling, and healthcare facility management
 * @category Managers
 */
export interface HealthSpaceManager {
    /**
     * Retrieves appointment information for the user.
     * Gets scheduled appointments based on search criteria.
     * @example
     * ```typescript
     * const appointments = await sdk.healthSpace.getAppointments(
     *   new AppointmentsRequest({
     *     date: { value: '2024-01-01', prefix: 'ge' }
     *   })
     * );
     * ```
     */
    getAppointments(request: AppointmentsRequest): Promise<BWellQueryResult<AppointmentBundle, BaseManagerError>>;
    /**
     * Cancels an existing appointment.
     * Marks an appointment as canceled with optional reason.
     * @example
     * ```typescript
     * await sdk.healthSpace.cancelAppointment(
     *   new CancelAppointmentRequest({
     *     id: '123',
     *     cancelationReason: {
     *       text: 'Schedule conflict',
     *       coding: [{ code: 'conflict' }]
     *     }
     *   })
     * );
     * ```
     */
    cancelAppointment(request: CancelAppointmentRequest): Promise<BWellTransactionResult<AppointmentUpdate, BaseManagerError>>;
    /**
     * Retrieves available cancellation reasons.
     * Gets predefined reasons for appointment cancellation.
     * @example
     * ```typescript
     * const reasons = await sdk.healthSpace.getCancellationReasons(
     *   new CancellationReasonsRequest({
     *     organization: { value: 'Organization/123' }
     *   })
     * );
     * ```
     */
    getCancellationReasons(request: CancellationReasonsRequest): Promise<BWellQueryResult<CancellationReasons, BaseManagerError>>;
}
