import { devicePlatformValues, } from "../../../models/enums/index.js";
import { ValidationRequest, } from "../../../requests/index.js";
import { isBlank } from "../../../utils/string-utils.js";
import { INVALID_APPLICATION_NAME_ERROR, INVALID_DEVICE_TOKEN_ERROR, INVALID_PLATFORM_NAME_ERROR, } from "./constants.js";
const isValidDevicePlatform = (value) => {
    return devicePlatformValues.includes(value);
};
/**
 * Validator for RegisterDeviceRequestInput.
 * Validates device token, platform name, and application name fields.
 */
class RegisterDeviceRequestValidator {
    validate(data, errors) {
        if (isBlank(data.deviceToken)) {
            errors.add(INVALID_DEVICE_TOKEN_ERROR);
        }
        if (!isValidDevicePlatform(data.platformName.toUpperCase())) {
            errors.add(INVALID_PLATFORM_NAME_ERROR);
        }
        if (isBlank(data.applicationName)) {
            errors.add(INVALID_APPLICATION_NAME_ERROR);
        }
    }
}
/**
 * Request class for registering a device.
 * @category Requests
 * @title RegisterDeviceRequest
 * @excerpt Request for registering a device
 */
export class RegisterDeviceRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new RegisterDeviceRequestValidator();
    }
}
/**
 * Validator for DeregisterDeviceRequestInput.
 * Validates the device token field.
 */
class DeregisterDeviceRequestValidator {
    validate(data, errors) {
        if (isBlank(data.deviceToken)) {
            errors.add(INVALID_DEVICE_TOKEN_ERROR);
        }
    }
}
/**
 * Request class for de-registering a device.
 * @category Requests
 * @title DeregisterDeviceRequest
 * @excerpt Request for de-registering a device
 */
export class DeregisterDeviceRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new DeregisterDeviceRequestValidator();
    }
}
