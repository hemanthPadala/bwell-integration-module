import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when a network error occurs
 * @title NetworkError
 * @excerpt Error thrown when a network error occurs
 
 * @category Errors
 */
export declare class NetworkError extends BWellError {
    status: number;
    constructor(message: string, status: number);
}
