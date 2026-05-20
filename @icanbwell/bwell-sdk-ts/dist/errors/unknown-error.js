import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an unknown error occurs
 * @title UnknownError
 * @excerpt Error thrown when an unknown error occurs
 
 * @category Errors
 */
export class UnknownError extends BWellError {
    constructor(message, data) {
        super(message);
        this.data = data;
        this.name = "UnknownError";
    }
}
