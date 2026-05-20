import { Credentials } from "../auth/index.js";
import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when invalid credentials type is provided
 * @title InvalidCredentialsTypeError
 * @excerpt Error thrown when invalid credentials type is provided
 
 * @category Errors
 */
export declare class InvalidCredentialsTypeError extends BWellError {
    readonly credentials: Credentials;
    constructor(message: string, credentials: Credentials);
}
