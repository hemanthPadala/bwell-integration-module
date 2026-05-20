import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when validation fails
 * @title ValidationError
 * @excerpt Error thrown when validation fails
 
 * @category Errors
 */
export declare class ValidationError extends BWellError {
    readonly errors: string[];
    constructor(errors: string[]);
}
