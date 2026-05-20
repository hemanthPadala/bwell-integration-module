import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when invalid credentials type is provided
 * @title InvalidCredentialsTypeError
 * @excerpt Error thrown when invalid credentials type is provided
 
 * @category Errors
 */
export class InvalidCredentialsTypeError extends BWellError {
    constructor(message, credentials) {
        super(message);
        this.credentials = credentials;
        this.name = "InvalidCredentialsTypeError";
    }
}
