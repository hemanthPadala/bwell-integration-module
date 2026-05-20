import { UpdateDeviceRegistrationMutationVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { DeregisterDeviceRequest, RegisterDeviceRequest } from "../../base/device/index.js";
export declare class DeregisterDeviceRequestFactory implements RequestFactory<DeregisterDeviceRequest, UpdateDeviceRegistrationMutationVariables> {
    create(request: DeregisterDeviceRequest): UpdateDeviceRegistrationMutationVariables;
}
export declare class RegisterDeviceRequestFactory implements RequestFactory<RegisterDeviceRequest, UpdateDeviceRegistrationMutationVariables> {
    create(request: RegisterDeviceRequest): UpdateDeviceRegistrationMutationVariables;
}
