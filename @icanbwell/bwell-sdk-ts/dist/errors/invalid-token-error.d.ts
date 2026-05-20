import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an invalid token is detected
 * @title InvalidTokenError
 * @excerpt Error thrown when an invalid token is detected
 
 * @category Errors
 */
export declare class InvalidTokenError extends BWellError {
    constructor(message?: string);
}
