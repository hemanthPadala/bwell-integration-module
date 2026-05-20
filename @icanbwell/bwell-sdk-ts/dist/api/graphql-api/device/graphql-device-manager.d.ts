import { LoggerProvider } from "../../../logger/index.js";
import { DeviceRegistrationResults } from "../../../models/index.js";
import { BWellTransactionResult } from "../../../results/index.js";
import type { DeviceManager } from "../../base/device/device-manager.js";
import { DeregisterDeviceRequest, RegisterDeviceRequest } from "../../base/device/index.js";
import { BaseManagerError } from "../../base/errors.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLDeviceManager extends GraphQLManager implements DeviceManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    registerDevice(request: RegisterDeviceRequest): Promise<BWellTransactionResult<DeviceRegistrationResults, BaseManagerError>>;
    deregisterDevice(request: DeregisterDeviceRequest): Promise<BWellTransactionResult<DeviceRegistrationResults, BaseManagerError>>;
}
