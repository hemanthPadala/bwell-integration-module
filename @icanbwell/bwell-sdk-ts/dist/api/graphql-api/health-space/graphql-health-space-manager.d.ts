import { ValidationError } from "../../../errors/index.js";
import { type LoggerProvider } from "../../../logger/index.js";
import { AppointmentBundle, AppointmentUpdate, CancellationReasons } from "../../../models/health-space/index.js";
import { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import type { BaseManagerError } from "../../base/errors.js";
import { AppointmentsRequest, CancelAppointmentRequest, CancellationReasonsRequest, HealthSpaceManager } from "../../base/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLHealthSpaceManager extends GraphQLManager implements HealthSpaceManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    getAppointments(request: AppointmentsRequest): Promise<BWellQueryResult<AppointmentBundle, ValidationError | BaseManagerError>>;
    /**
     * Cancels an appointment by validating the request and calling the GraphQL mutation.
     *
     * @param request - The CancelAppointmentRequest containing appointment id and optional cancelation reason.
     * @returns A BWellTransactionResult containing the cancelled appointment data or an error.
     *
     * The method performs the following steps:
     * 1. Validates the request. If validation fails, returns a failure result with validation errors.
     * 2. Calls the cancel appointment mutation using the GraphQL SDK.
     * 3. Handles the transaction result:
     *    - If the mutation fails, logs the error and returns a failure result.
     *    - If successful, returns a success result with the updated appointment data.
     */
    cancelAppointment(request: CancelAppointmentRequest): Promise<BWellTransactionResult<AppointmentUpdate, BaseManagerError>>;
    getCancellationReasons(request: CancellationReasonsRequest): Promise<BWellQueryResult<CancellationReasons, ValidationError | BaseManagerError>>;
}
