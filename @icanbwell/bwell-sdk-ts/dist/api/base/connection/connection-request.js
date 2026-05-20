var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ConnectionRequestValidator_dataSourceRequestValidator;
import { ValidationRequest } from "../../../requests/index.js";
import { isNullOrUndefinedOrEmptyString } from "../../../utils/type-utils.js";
/**
 * Error message for when the connection id is not defined.
 */
export const UNDEFINED_CONNECTION_ID_ERROR = "connectionId cannot be null or empty";
/**
 * Error message for when the username is not defined.
 */
export const UNDEFINED_USERNAME_ERROR = "username cannot be null or empty";
/**
 * Error message for when the password is not defined.
 */
export const UNDEFINED_PASSWORD_ERROR = "password cannot be null or empty";
/**
 * Validator for data source requests. Ensures that the connectionId is defined, not null and not empty.
 */
export class DataSourceRequestValidator {
    validate(data, errors) {
        if (data.connectionId === "") {
            errors.add(UNDEFINED_CONNECTION_ID_ERROR);
        }
    }
}
/**
 * Validator for connection requests. Ensures that the connectionId is defined
 * and that username and password are provided when integrationType is not DIRECT.
 */
export class ConnectionRequestValidator {
    constructor() {
        _ConnectionRequestValidator_dataSourceRequestValidator.set(this, new DataSourceRequestValidator());
    }
    validate(data, errors) {
        __classPrivateFieldGet(this, _ConnectionRequestValidator_dataSourceRequestValidator, "f").validate(data, errors);
        if (data.integrationType === "DIRECT") {
            return;
        }
        if (isNullOrUndefinedOrEmptyString(data.username)) {
            errors.add(UNDEFINED_USERNAME_ERROR);
        }
        if (isNullOrUndefinedOrEmptyString(data.password)) {
            errors.add(UNDEFINED_PASSWORD_ERROR);
        }
    }
}
_ConnectionRequestValidator_dataSourceRequestValidator = new WeakMap();
/**
 * Base request object for interacting with the API using a connectionId.
 * @title BaseDataSourceRequest
 * @excerpt Base request object for interacting with the API using a connectionId
 */
export class BaseDataSourceRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new DataSourceRequestValidator();
    }
}
/**
 * Request object for interacting with the API using a connection id.
 * @category Requests
 * @title DataSourceRequest
 * @excerpt Request object for interacting with the API using a connection id
 */
export class DataSourceRequest extends BaseDataSourceRequest {
}
/**
 * Request object for creating a connection.
 * @category Requests
 * @title ConnectionRequest
 * @excerpt Request object for creating a connection
 */
export class ConnectionRequest extends BaseDataSourceRequest {
    constructor() {
        super(...arguments);
        this.validator = new ConnectionRequestValidator();
    }
    transformInput(input) {
        var _a, _b, _c;
        return {
            connectionId: input.connectionId,
            username: (_a = input.username) !== null && _a !== void 0 ? _a : null,
            password: (_b = input.password) !== null && _b !== void 0 ? _b : null,
            integrationType: (_c = input.integrationType) !== null && _c !== void 0 ? _c : null,
        };
    }
}
