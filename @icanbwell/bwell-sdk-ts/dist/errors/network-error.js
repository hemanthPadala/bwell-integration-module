import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when a network error occurs
 * @title NetworkError
 * @excerpt Error thrown when a network error occurs
 
 * @category Errors
 */
export class NetworkError extends BWellError {
    constructor(message, status) {
        super(message);
        this.status = status;
        this.name = "NetworkError";
    }
}
