import type { IntegrationType } from "../../../graphql/schema.js";
import { ErrorsCollector, ValidationRequest } from "../../../requests/index.js";
/**
 * Error message for when the connection id is not defined.
 */
export declare const UNDEFINED_CONNECTION_ID_ERROR = "connectionId cannot be null or empty";
/**
 * Error message for when the username is not defined.
 */
export declare const UNDEFINED_USERNAME_ERROR = "username cannot be null or empty";
/**
 * Error message for when the password is not defined.
 */
export declare const UNDEFINED_PASSWORD_ERROR = "password cannot be null or empty";
/**
 * Input object for fetching a data source by connection id.
 * @category Inputs
 * @title DataSourceRequestInput
 * @excerpt Input for fetching data source by connection id
 */
export type DataSourceRequestInput = {
    connectionId: string;
};
/**
 * Input object for creating a connection with authentication credentials.
 * @category Inputs
 * @title ConnectionRequestInput
 * @excerpt Input for creating connection with credentials
 */
export type ConnectionRequestInput = DataSourceRequestInput & {
    username?: string;
    password?: string;
    integrationType?: IntegrationType;
};
/**
 * Wire-layer representation of ConnectionRequestInput with nulls instead of
 * undefined, matching what the GraphQL mutation expects.
 */
export type ConnectionRequestData = DataSourceRequestInput & {
    username: string | null;
    password: string | null;
    integrationType: IntegrationType | null;
};
/**
 * Validator for data source requests. Ensures that the connectionId is defined, not null and not empty.
 */
export declare class DataSourceRequestValidator<T extends DataSourceRequestInput> {
    validate(data: T, errors: ErrorsCollector): void;
}
/**
 * Validator for connection requests. Ensures that the connectionId is defined
 * and that username and password are provided when integrationType is not DIRECT.
 */
export declare class ConnectionRequestValidator<T extends ConnectionRequestInput> {
    #private;
    validate(data: T, errors: ErrorsCollector): void;
}
/**
 * Base request object for interacting with the API using a connectionId.
 * @title BaseDataSourceRequest
 * @excerpt Base request object for interacting with the API using a connectionId
 */
export declare class BaseDataSourceRequest<I extends DataSourceRequestInput, T = I> extends ValidationRequest<I, T> {
    protected validator: DataSourceRequestValidator<I>;
}
/**
 * Request object for interacting with the API using a connection id.
 * @category Requests
 * @title DataSourceRequest
 * @excerpt Request object for interacting with the API using a connection id
 */
export declare class DataSourceRequest extends BaseDataSourceRequest<DataSourceRequestInput> {
}
/**
 * Request object for creating a connection.
 * @category Requests
 * @title ConnectionRequest
 * @excerpt Request object for creating a connection
 */
export declare class ConnectionRequest extends BaseDataSourceRequest<ConnectionRequestInput, ConnectionRequestData> {
    protected validator: ConnectionRequestValidator<ConnectionRequestInput>;
    protected transformInput(input: ConnectionRequestInput): ConnectionRequestData;
}
