import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when authentication fails
 * @title AuthenticationError
 * @excerpt Error thrown when authentication fails
 
 * @category Errors
 */
export class AuthenticationError extends BWellError {
    constructor(message = "Authentication Error") {
        super(message);
        this.name = "AuthenticationError";
    }
}
