import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an unknown error occurs
 * @title UnknownError
 * @excerpt Error thrown when an unknown error occurs
 
 * @category Errors
 */
export declare class UnknownError extends BWellError {
    data?: unknown;
    constructor(message: string, data?: unknown);
}
