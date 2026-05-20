import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an illegal argument is provided
 * @title IllegalArgumentError
 * @excerpt Error thrown when an illegal argument is provided
 
 * @category Errors
 */
export class IllegalArgumentError extends BWellError {
    constructor(message = "Illegal Argument Error") {
        super(message);
        this.name = "IllegalArgumentError";
    }
}
