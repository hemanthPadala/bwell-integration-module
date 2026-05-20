import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an invalid client key is provided
 * @title InvalidClientKeyError
 * @excerpt Error thrown when an invalid client key is provided
 
 * @category Errors
 */
export declare class InvalidClientKeyError extends BWellError {
    constructor(message?: string);
}
