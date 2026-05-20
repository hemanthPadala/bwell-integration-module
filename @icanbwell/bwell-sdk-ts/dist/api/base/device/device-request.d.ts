import { DevicePlatform } from "../../../models/enums/index.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for registering a device to receive push notifications.
 * @category Inputs
 * @title RegisterDeviceRequestInput
 * @excerpt Input for registering a device
 */
export type RegisterDeviceRequestInput = {
    deviceToken: string;
    platformName: DevicePlatform;
    applicationName: string;
};
/**
 * Validator for RegisterDeviceRequestInput.
 * Validates device token, platform name, and application name fields.
 */
declare class RegisterDeviceRequestValidator implements Validator<RegisterDeviceRequestInput> {
    validate(data: RegisterDeviceRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request class for registering a device.
 * @category Requests
 * @title RegisterDeviceRequest
 * @excerpt Request for registering a device
 */
export declare class RegisterDeviceRequest extends ValidationRequest<RegisterDeviceRequestInput> {
    protected validator: RegisterDeviceRequestValidator;
}
/**
 * Input object for deregistering a device
 * @category Inputs
 * @title DeregisterDeviceRequestInput
 * @excerpt Input for deregistering a device
 */
export type DeregisterDeviceRequestInput = {
    deviceToken: string;
};
/**
 * Validator for DeregisterDeviceRequestInput.
 * Validates the device token field.
 */
declare class DeregisterDeviceRequestValidator implements Validator<DeregisterDeviceRequestInput> {
    validate(data: DeregisterDeviceRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request class for de-registering a device.
 * @category Requests
 * @title DeregisterDeviceRequest
 * @excerpt Request for de-registering a device
 */
export declare class DeregisterDeviceRequest extends ValidationRequest<DeregisterDeviceRequestInput> {
    protected validator: DeregisterDeviceRequestValidator;
}
export {};
