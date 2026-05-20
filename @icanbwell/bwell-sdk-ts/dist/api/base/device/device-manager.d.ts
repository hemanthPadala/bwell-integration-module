import { DeviceRegistrationResults } from "../../../models/index.js";
import type { BWellTransactionResult } from "../../../results/index.js";
import type { BaseManagerError } from "../errors.js";
import { DeregisterDeviceRequest, RegisterDeviceRequest } from "./index.js";
/**
 * Methods to register/deregister mobile devices.
 *
 * @title DeviceManager
 * @excerpt Methods to register/deregister mobile devices
 * @category Managers
 */
export interface DeviceManager {
    /**
     * Register device to receive push notifications.
     *
     * @param {RegisterDeviceRequest} request - Request class instance containing device registration information.
     * @returns {Promise<BWellTransactionResult<DeviceRegistrationResults, BaseManagerError>>} Registration results or an error.
     * @example
     * ```typescript
     * const results = await sdk.device.registerDevice(
     *   new RegisterDeviceRequest({
     *     deviceToken: "123",
     *     platformName: "IOS",
     *     applicationName: "my-app"
     *   })
     * );
     * ```
     */
    registerDevice(request: RegisterDeviceRequest): Promise<BWellTransactionResult<DeviceRegistrationResults, BaseManagerError>>;
    /**
     * Deregisters a device so that it will no longer receive notifications.
     * @param {DeregisterDeviceRequest} request - Request class instance to deregister the device
     * @returns {Promise<BWellTransactionResult<DeviceRegistrationResults, BaseManagerError>>} The deregistration results or an error.
     * @example
     * ```typescript
     * const results = await sdk.device.deregisterDevice(
     *   new DeregisterDeviceRequest({
     *     deviceToken: "123"
     *   })
     * );
     * ```
     */
    deregisterDevice(request: DeregisterDeviceRequest): Promise<BWellTransactionResult<DeviceRegistrationResults, BaseManagerError>>;
}
