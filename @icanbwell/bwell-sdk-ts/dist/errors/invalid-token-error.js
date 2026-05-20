import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an invalid token is detected
 * @title InvalidTokenError
 * @excerpt Error thrown when an invalid token is detected
 
 * @category Errors
 */
export class InvalidTokenError extends BWellError {
    constructor(message = "Invalid Token Error") {
        super(message);
        this.name = "InvalidTokenError";
    }
}
