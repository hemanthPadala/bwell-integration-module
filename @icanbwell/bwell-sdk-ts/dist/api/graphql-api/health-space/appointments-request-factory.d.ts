import { AppointmentsQueryVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { AppointmentsRequest } from "../../base/health-space/index.js";
/**
 * A factory class for creating `AppointmentsQueryVariables` objects from `AppointmentsRequest` objects.
 * Implements the `RequestFactory` interface.
 *
 * @implements RequestFactory<AppointmentsRequest, AppointmentsQueryVariables>
 */
export declare class AppointmentsRequestFactory implements RequestFactory<AppointmentsRequest, AppointmentsQueryVariables> {
    create(request: AppointmentsRequest): AppointmentsQueryVariables;
}
